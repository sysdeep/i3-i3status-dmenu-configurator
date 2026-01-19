import { useState } from "react";
import { from_json_v1 } from "./convertor_v1";
import type { Theme } from "../../core/i3theme";

type Props = {
  onChange: (t: Theme) => void;
};

export default function ImportExport({ onChange }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [errMessage, setErrMessage] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Get the first file from the selection
    if (event.target.files) {
      setFile(event.target.files[0]);
    }
  };

  const upload_file = async () => {
    if (!file) {
      console.log("Please select a file first!");
      return;
    }

    let jdata;
    try {
      jdata = await parse_file(file);
    } catch (error) {
      const err = error as Error; // Assert the type
      setErrMessage(err.message);
      return;
    }

    let theme;
    try {
      theme = from_json(jdata);
    } catch (error) {
      const err = error as Error; // Assert the type
      setErrMessage(err.message);
      return;
    }

    onChange(theme);
  };
  return (
    <div>
      {errMessage && <p>{errMessage}</p>}

      <div>
        <input type='file' id='fileInput' onChange={handleFileChange} />
        <button onClick={upload_file}>Upload File</button>
      </div>
    </div>
  );
}

async function parse_file(file: File): Promise<any> {
  const content = await new Response(file).text();

  let data = JSON.parse(content);

  return data;
}

function from_json(data: any): Theme {
  const spec_version = data["spec_version"];

  let theme;
  switch (spec_version) {
    case 1:
      theme = from_json_v1(data);
      break;

    default:
      throw new Error("unsupported spec version: " + String(spec_version));
  }

  return theme;
}
