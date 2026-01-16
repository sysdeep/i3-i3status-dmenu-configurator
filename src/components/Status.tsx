import type { ReactNode } from "react";
import type { FlatTheme } from "../core/i3theme";

type Props = {
  colors: FlatTheme;
};

export default function Status({ colors }: Props) {
  const focused: WorkspaceColors = {
    border: colors.bar_focused_workspace_border,
    background: colors.bar_focused_workspace_background,
    text: colors.bar_focused_workspace_text,
  };

  const active: WorkspaceColors = {
    border: colors.bar_active_workspace_border,
    background: colors.bar_active_workspace_background,
    text: colors.bar_active_workspace_text,
  };

  const inactive: WorkspaceColors = {
    border: colors.bar_inactive_workspace_border,
    background: colors.bar_inactive_workspace_background,
    text: colors.bar_inactive_workspace_text,
  };

  const urgent: WorkspaceColors = {
    border: colors.bar_urgent_workspace_border,
    background: colors.bar_urgent_workspace_background,
    text: colors.bar_urgent_workspace_text,
  };

  const binding: WorkspaceColors = {
    border: colors.bar_binding_mode_border,
    background: colors.bar_binding_mode_background,
    text: colors.bar_binding_mode_text,
  };

  const bar_style = {
    "background-color": colors.bar_background,
  };

  const status_style = {
    color: colors.bar_statusline,
  };

  const separator_style = {
    color: colors.bar_separator,
  };

  return (
    <div id='i3status' style={bar_style}>
      <div className='workspaces'>
        <WorkspaceTile colors={focused}>1: focused</WorkspaceTile>
        <WorkspaceTile colors={active}>2: active</WorkspaceTile>
        <WorkspaceTile colors={inactive}>3: inactive</WorkspaceTile>
        <WorkspaceTile colors={urgent}>4: urgent</WorkspaceTile>
        <WorkspaceTile colors={binding}>5: binding</WorkspaceTile>
        <WorkspaceTile colors={inactive}>6</WorkspaceTile>
        <WorkspaceTile colors={inactive}>7</WorkspaceTile>
      </div>
      <div className='status' style={status_style}>
        <span className='item'>438.5 GiB</span>
        <span className='separator' style={separator_style}>
          |
        </span>
        <span className='item good'>W: (065% at Prometheus, 866 Mb/s) 192.168.1.2</span>
        <span className='separator' style={separator_style}>
          |
        </span>
        <span className='item degraded'>BAT 20.00% 00:10:00</span>
        <span className='separator' style={separator_style}>
          |
        </span>
        <span className='item bad'>5.00</span>
        <span className='separator' style={separator_style}>
          |
        </span>
        <span className='item'>2017-02-05 22:35:25</span>
      </div>
    </div>
  );
}

type WorkspaceColors = {
  border: string;
  background: string;
  text: string;
};

type WorkspaceTileProps = {
  colors: WorkspaceColors;
  children: ReactNode;
};

function WorkspaceTile({ colors, children }: WorkspaceTileProps) {
  const style = {
    "border-color": colors.border,
    "background-color": colors.background,
    color: colors.text,
  };
  return (
    <span className='workspace inactive' style={style}>
      {children}
    </span>
  );
}
