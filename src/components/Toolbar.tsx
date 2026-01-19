import type { ReactNode } from "react";
import type { Colors } from "../core/i3theme";

type Props = {
  colors: Colors;
};

export default function Toolbar({ colors }: Props) {
  const focused: ColorRow = {
    border: colors["client_focused_border"],
    background: colors.client_focused_background,
    text: colors.client_focused_text,
    indicator: colors.client_focused_indicator,
    child_border: colors.client_focused_cborder,
  };

  const focused_inactive: ColorRow = {
    border: colors.client_focused_inactive_border,
    background: colors.client_focused_inactive_background,
    text: colors.client_focused_inactive_text,
    indicator: colors.client_focused_inactive_indicator,
    child_border: colors.client_focused_inactive_cborder,
  };

  const unfocused: ColorRow = {
    border: colors.client_unfocused_border,
    background: colors.client_unfocused_background,
    text: colors.client_unfocused_text,
    indicator: colors.client_unfocused_indicator,
    child_border: colors.client_unfocused_cborder,
  };

  const urgent: ColorRow = {
    border: colors.client_urgent_border,
    background: colors.client_urgent_background,
    text: colors.client_urgent_text,
    indicator: colors.client_urgent_indicator,
    child_border: colors.client_urgent_cborder,
  };

  const placeholder: ColorRow = {
    border: colors.client_placeholder_border,
    background: colors.client_placeholder_background,
    text: colors.client_placeholder_text,
    indicator: colors.client_placeholder_indicator,
    child_border: colors.client_placeholder_cborder,
  };

  return (
    <div id='toolbar'>
      {/* TODO */}
      {/* <div id='dmenu'>
        <div className='prompt'>dmenu prompt &gt;</div>
        <div className='items'>
          <span className='item normal'>[</span>
          <span className='item selected'>2to3</span>
          <span className='item normal'>7zr</span>
          <span className='item normal'>accept</span>
          <span className='item normal'>accessdb</span>
          <span className='item normal'>aconnect</span>
          <span className='item normal'>acpi_available</span>
          <span className='item normal'>acpid</span>
          <span className='item normal'>acpi_listen</span>
          <span className='item normal'>addgroup</span>
        </div>
      </div> */}
      <div id='windows'>
        <table width='100%' cellPadding='0' cellSpacing='0'>
          <tbody>
            <tr className='titles'>
              <TitleTile color={focused}>focused window</TitleTile>
              <TitleTile color={focused_inactive}>inactive window</TitleTile>
              <TitleTile color={unfocused}>unfocused window</TitleTile>
              <TitleTile color={urgent}>urgent window</TitleTile>
              <TitleTile color={placeholder}>placeholder window</TitleTile>
            </tr>
            <tr className='windows'>
              <WindowTile color={focused} background={colors.client_background} />
              <WindowTile color={focused_inactive} background={colors.client_background} />
              <WindowTile color={unfocused} background={colors.client_background} />
              <WindowTile color={urgent} background={colors.client_background} />
              <WindowTile color={placeholder} background={colors.client_background} />
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

// title
type TitleTileProps = {
  color: ColorRow;
  children: ReactNode;
};

function TitleTile({ color, children }: TitleTileProps) {
  const style = {
    borderTopColor: color.border,
    borderBottomColor: color.border,
    backgroundColor: color.background,
    color: color.text,
  };

  return (
    <td className='title' style={style}>
      {children}
    </td>
  );
}

// window
type WindowTileProps = {
  color: ColorRow;
  background: string;
};

function WindowTile({ color, background }: WindowTileProps) {
  const style = {
    borderLeftColor: color.border,
    borderRightColor: color.border,
    borderBottomColor: color.border,
    backgroundColor: background,
  };

  return (
    <td className='window' style={style}>
      &nbsp;
    </td>
  );
}

type ColorRow = {
  border: string;
  background: string;
  text: string;
  indicator: string;
  child_border: string;
};
