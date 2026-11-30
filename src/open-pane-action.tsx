import { Action, closeMainWindow, Icon, PopToRootType } from "@raycast/api";
import { showHexError } from "./feedback";
import { control } from "./hex";

export function OpenPaneAction({ pane, title = "Open in Hex" }: { pane: "history" | "meetings"; title?: string }) {
  return (
    <Action
      title={title}
      icon={Icon.Window}
      onAction={async () => {
        // Keep this view alive while Raycast gives up focus and Hex opens the pane.
        await closeMainWindow({ popToRootType: PopToRootType.Suspended });
        try {
          await control(["window", "show"], ["--", pane]);
        } catch (error) {
          await showHexError(error, true);
        }
      }}
    />
  );
}
