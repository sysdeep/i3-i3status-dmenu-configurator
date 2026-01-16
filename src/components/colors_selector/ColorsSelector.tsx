import type { FlatTheme } from "../../core/i3theme";
import BarFrame from "./BarFrame";
import ClientFrame from "./ClientFrame";

type Props = {
  colors: FlatTheme;
  onChange: (key: string, value: string) => void;
};

export default function ColorsSelector({ colors, onChange }: Props) {
  return (
    <div id='colors'>
      <ClientFrame colors={colors} onChange={onChange} />

      <BarFrame colors={colors} onChange={onChange} />

      {/* TODO */}
      {/* <h2>dmenu</h2>
      <table id='dmenu-input'>
        <tr>
          <td>item</td>
          <td>bground</td>
          <td>text</td>
        </tr>
        <tr className='normal'>
          <td>normal</td>
          <td>
            <input className='background jscolor' value='222222' />
          </td>
          <td>
            <input className='foreground jscolor' value='bbbbbb' />
          </td>
        </tr>
        <tr className='selected'>
          <td>selected</td>
          <td>
            <input className='background jscolor' value='005577' />
          </td>
          <td>
            <input className='foreground jscolor' value='eeeeee' />
          </td>
        </tr>
      </table> */}
    </div>
  );
}
