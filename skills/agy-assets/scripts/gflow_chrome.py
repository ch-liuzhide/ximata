"""Direct Google Flow web session for gflow-cli 0.123. No UI fallback."""
import functools
import json
import os
import subprocess
from pathlib import Path

import click


def invoke(payload):
    import playwright
    package = Path(playwright.__file__).parent / "driver" / "package"
    node = package.parent / ("node.exe" if os.name == "nt" else "node")
    script = Path(__file__).with_name("gflow_cdp.cjs")
    if not script.is_file() or not node.exists():
        raise click.ClickException("CDP transport incomplete. Reinstall the local extension.")
    if payload.get("cmd") not in ("check", "preview"):
        click.echo("Using existing Chrome. Approve its debugging prompt if shown.", err=True)
    r = subprocess.run(
        [str(node), str(script)], input=json.dumps(payload), text=True,
        env={**os.environ, "GFLOW_CDP_PLAYWRIGHT": str(package)}
    )
    if r.returncode:
        raise click.exceptions.Exit(max(1, r.returncode))


def dispatch(cmd, kw):
    if kw.get("profile") or kw.get("tool_specs") or kw.get("ui_mode") or kw.get("end_image_deprecated"):
        raise click.UsageError("CDP uses the connected Chrome profile and the Google Flow web service. Remove profile, tool, legacy frame and UI overrides.")
    if cmd == "status":
        return invoke({"cmd": cmd, "project": os.getenv("GFLOW_CDP_PROJECT")})
    project = kw.get("project_id") or os.getenv("GFLOW_CDP_PROJECT")
    if cmd == "credits":
        return invoke({"cmd": cmd, "project": project})
    if kw.get("count", 1) != 1 or kw.get("resolution") not in (None, "720p"):
        raise click.UsageError("CDP supports one 720p generation per request. For full HD export use --cdp-hd.")
    from gflow_cli.cli_video import _resolve_i2v_args
    first, prompt = _resolve_i2v_args(kw["image"], kw["prompt"], kw["initial_frame"])
    if not kw["end_frame"] or not kw.get("output_file"):
        raise click.UsageError("Specify --initial-frame, --end-frame and an unused --out-file ending in .mp4.")
    budget = kw.get("max_credits")
    if budget is None and os.getenv("GFLOW_CLI_MAX_CREDITS") and not kw.get("no_max_credits"):
        budget = os.environ["GFLOW_CLI_MAX_CREDITS"]
    name = kw.get("project_name")
    if name:
        raise click.UsageError("Use an existing Flow --project UUID with direct session mode.")
    if not (project or kw.get("cdp_preview")):
        raise click.UsageError("Supply --project UUID or GFLOW_CDP_PROJECT. Existing tabs remain untouched.")
    model = kw.get("model") or "veo-lite"
    invoke({
        "cmd": "preview" if kw.get("cdp_preview") else cmd,
        "first": str(first), "last": str(kw["end_frame"]), "out": str(kw["output_file"]),
        "prompt": prompt, "model": "omni-1.2-flash" if model == "omni-1.2" else model,
        "ratio": kw["aspect"], "seconds": int(kw.get("duration") or 8),
        "scale": 1080 if kw.get("cdp_hd") else 720, "maxCredits": budget,
        "project": project, "projectName": name,
    })


def register(cmd, name):
    original = cmd.callback
    cmd.params.append(click.Option(["--cdp/--no-cdp"], default=True, envvar="GFLOW_CLI_CDP",
        help="Default: direct Flow requests in the existing Chrome session. Use --no-cdp to explicitly select stock gflow."))
    if name == "i2v":
        cmd.params.extend([
            click.Option(["--cdp-hd"], is_flag=True, help="Export the resulting 720p generation via Flow's 1080p enhancement."),
            click.Option(["--cdp-preview"], is_flag=True, help="Offline validation only. No Chrome, no uploads, no credits."),
        ])
    elif name == "credits":
        cmd.params.append(click.Option(["--cdp-project", "project_id"], help="Choose an existing Flow tab without navigating."))

    @functools.wraps(original)
    def callback(*args, **kw):
        cdp = kw.pop("cdp", False)
        if cdp or kw.get("cdp_preview"):
            return dispatch(name, kw)
        if kw.pop("cdp_hd", False) or (name == "credits" and kw.pop("project_id", None)):
            raise click.UsageError("Select --cdp for CDP-only options.")
        kw.pop("cdp_preview", None)
        return original(*args, **kw)
    cmd.callback = callback


@click.group("cdp")
def group():
    """Existing Chrome via local DevTools. Never opens a separate login profile."""


@group.command("check")
def check_port():
    """Offline check for Chrome's DevToolsActivePort. Never connects."""
    invoke({"cmd": "check"})


@group.command("status")
@click.option("--project", default=None, envvar="GFLOW_CDP_PROJECT")
def status(project):
    """Check whether Flow is signed in using the current Chrome session."""
    invoke({"cmd": "status", "project": project})


@group.command("projects")
def projects():
    """Show IDs of the currently open Flow projects only."""
    invoke({"cmd": "projects"})


@group.command("models")
@click.option("--project", default=None, envvar="GFLOW_CDP_PROJECT")
def models(project):
    """Read the actual session's dual-frame model choices."""
    invoke({"cmd": "models", "project": project})


@group.command("list")
@click.option("--project", required=True, envvar="GFLOW_CDP_PROJECT")
def clips(project):
    """Read a project's dual-frame results and verify input order."""
    invoke({"cmd": "list", "project": project})


@group.command("download")
@click.argument("workflow")
@click.option("--project", required=True, envvar="GFLOW_CDP_PROJECT")
@click.option("--out", required=True, type=click.Path(dir_okay=False, path_type=Path))
@click.option("--hd", is_flag=True, help="Fetch the existing 1080p version. Never request a new enhancement.")
def download(workflow, project, out, hd):
    """Download an existing dual-frame clip from this project with no local receipt."""
    invoke({"cmd": "download", "project": project, "out": str(out.absolute()),
            "workflow": workflow, "hd": hd})


def read_json(filename):
    try:
        return json.loads(filename.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, ValueError) as exc:
        raise click.UsageError("Cannot read " + filename.name + " as JSON.") from exc


def run_receipt(receipt, cmd):
    job = read_json(receipt / ("submit.json" if cmd == "resume" else "slate.json"))
    if not isinstance(job, dict) or not job.get("project"):
        raise click.UsageError("Expected a local Flow job with a project ID.")
    selected = os.getenv("GFLOW_CDP_PROJECT")
    if selected and selected != job["project"]:
        raise click.UsageError("The receipt does not match GFLOW_CDP_PROJECT.")
    invoke({"cmd": cmd, "dir": str(receipt.resolve()), "project": job["project"],
            "capped": bool(os.getenv("GFLOW_CLI_MAX_CREDITS"))})


@group.command("resume")
@click.argument("receipt", type=click.Path(exists=True, file_okay=False, path_type=Path))
def resume(receipt):
    """Reconcile and download an existing job. Never submit a new generation."""
    run_receipt(receipt, "resume")


@group.command("execute")
@click.argument("receipt", type=click.Path(exists=True, file_okay=False, path_type=Path))
@click.option("--submit", is_flag=True, required=True, help="Generate exactly one clip from this staged frame pair.")
def execute(receipt, submit):
    """Submit a previously uploaded frame pair and print the workflow ID."""
    run_receipt(receipt, "execute")


@group.command("batch")
@click.argument("manifest", type=click.Path(exists=True, dir_okay=False, path_type=Path))
@click.option("--project", envvar="GFLOW_CDP_PROJECT")
@click.option("--submit", is_flag=True, help="Upload, generate and download with one Chrome connection.")
@click.option("--upload-only", is_flag=True, help="Upload pairs only. No generation until execute --submit.")
@click.option("--in-flight", type=click.IntRange(1, 3), help="With --submit, keep up to this many unfinished clips in progress. Default 1.")
@click.option("--continue", "continuing", is_flag=True, help="Reuse matching receipts. Submitted clips are never resubmitted.")
def batch(manifest, project, submit, upload_only, continuing, in_flight):
    """Process a JSON array of shots. Default is offline validation only."""
    if submit and upload_only:
        raise click.UsageError("Choose --submit or --upload-only.")
    if in_flight is not None and not submit:
        raise click.UsageError("Use --in-flight only with --submit.")
    if (submit or upload_only or continuing) and not project:
        raise click.UsageError("Supply an existing --project UUID or GFLOW_CDP_PROJECT.")
    rows = read_json(manifest)
    if not isinstance(rows, list) or not 1 <= len(rows) <= 150:
        raise click.UsageError("Expected a nonempty JSON array of up to 150 items.")
    fields = {"out", "first", "last", "ratio", "prompt", "model", "seconds", "scale", "maxCredits", "count"}
    for index, row in enumerate(rows, start=1):
        if not isinstance(row, dict) or set(row) - fields:
            raise click.UsageError(f"Invalid or unknown parameters in item {index}.")
        for k in ("out", "first", "last"):
            if not isinstance(row.get(k), str) or not row[k].strip():
                raise click.UsageError(f"Item {index} needs a local {k} path.")
            row[k] = str((manifest.parent / row[k]).resolve())
        if os.getenv("GFLOW_CLI_MAX_CREDITS"):
            row["maxCredits"] = os.environ["GFLOW_CLI_MAX_CREDITS"]
    invoke({"cmd": "i2v" if submit else "upload" if upload_only else "preview",
            "items": rows, "project": project, "continue": continuing, "inFlight": in_flight or 1})


def install(main):
    main.add_command(group)
    for family, key, mode in [("auth", "status", "status"), ("credits", "user", "credits"), ("video", "i2v", "i2v")]:
        register(main.commands[family].commands[key], mode)
