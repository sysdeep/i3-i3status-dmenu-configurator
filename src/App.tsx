import ColorsSelector from "./components/colors_selector/ColorsSelector";
import Toolbar from "./components/Toolbar";
import Status from "./components/Status";
import Configuration from "./components/Configuration";
import { useState } from "react";
import { default_flat_theme, default_theme, type FlatTheme, type i3Theme } from "./core/i3theme";
import { ChromePicker, SketchPicker } from "react-color";

function App() {
  const [colors, setColors] = useState<FlatTheme>(default_flat_theme());

  const onColorChanged = (key: string, value: string) => {
    setColors((current) => ({ ...current, [key]: value }));
  };
  // const [isp, setIsp] = useState<boolean>(false);

  // const parent = {
  //   position: "relative",
  //   width: "300px",
  //   height: "200px",
  //   border: "1px solid black",
  // };
  // const popover = {
  //   position: "absolute",
  //   zIndex: "2",
  //   // display: "inline-block",
  // };
  // const cover = {
  //   position: "fixed",
  //   top: "0px",
  //   right: "0px",
  //   bottom: "0px",
  //   left: "0px",
  // };

  return (
    <>
      <Toolbar colors={colors} />
      <h1>Online Colorscheme Configurator for i3, i3status, dmenu</h1>

      <ColorsSelector colors={colors} onChange={onColorChanged} />
      {/* <div>
        <button onClick={() => setIsp(true)}>color</button>
        {isp && (
          <div style={parent}>
            <div style={popover}>
              <div style={cover} onClick={() => setIsp(false)}>
                <ChromePicker />;
              </div>
            </div>
          </div>
        )}
      </div> */}

      <Configuration colors={colors} />
      <div id='links'>
        <a href='https://i3wm.org/docs/userguide.html' target='_blank'>
          i3 Userguide
        </a>
        |
        <a href='https://i3wm.org/i3status/manpage.html' target='_blank'>
          i3status Userguide
        </a>
      </div>
      <Status colors={colors} />
    </>
  );
}

export default App;
