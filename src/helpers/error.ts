import * as vscode from "vscode";
import { Provider } from "../ioc/provider";
import { parallelsOutputChannel } from "./channel";
export async function ShowErrorMessage(
  module: string,
  message: string,
  sendTelemetry = false,
  outputChannel?: vscode.OutputChannel
): Promise<void> {
  if (sendTelemetry) {
    const telemetry = Provider.telemetry();
    telemetry.sendErrorEvent(module, message);
  }

  const selection = await vscode.window.showErrorMessage(
    message,
    "Open Logs"
  );

  if (selection === "Open Logs") {
    (outputChannel ?? parallelsOutputChannel).show();
  }
}

