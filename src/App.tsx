import ColorsSelector from "./components/colors_selector/ColorsSelector";
import Toolbar from "./components/Toolbar";
import Status from "./components/Status";
import Configuration from "./components/configuration/Configuration";
import { useState } from "react";
import { default_theme, type Theme } from "./core/i3theme";

function App() {
  const [theme, setTheme] = useState<Theme>(default_theme());

  const onColorChanged = (key: string, value: string) => {
    setTheme((current) => {
      return {
        ...current,
        colors: {
          ...current.colors,
          [key]: value,
        },
      };
    });
  };

  const onThemeChanged = (th: Theme) => {
    setTheme((current) => {
      return {
        ...current,
        colors: { ...th.colors },
        description: th.description,
      };
    });
  };

  return (
    <>
      <Toolbar colors={theme.colors} />
      <h1>Online Colorscheme Configurator for i3, i3status, dmenu</h1>

      <ColorsSelector colors={theme.colors} onChange={onColorChanged} />

      {/* <ImportExport onChange={setTheme} /> */}

      <Configuration theme={theme} onChange={onThemeChanged} />
      <div id='links'>
        <a href='https://i3wm.org/docs/userguide.html' target='_blank'>
          i3 Userguide
        </a>
        |
        <a href='https://i3wm.org/i3status/manpage.html' target='_blank'>
          i3status Userguide
        </a>
      </div>
      <Status colors={theme.colors} />
    </>
  );
}

export default App;
