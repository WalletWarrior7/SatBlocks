/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly';
import {blocks} from './blocks/text';
import {blocks as satBlocks} from './blocks/satellites';
import {forBlock} from './generators/javascript';
import {javascriptGenerator} from 'blockly/javascript';
// For persistence
// import {save, load} from './serialization';
import {toolbox} from './toolbox';
import './index.css';
import Interpreter from 'js-interpreter';
import { GroundStation } from './satellites/groundStation';
import { SpacePacket } from './satellites/spacePacket';


const SAT_BASE = "http://localhost:3001/api";

// Register the blocks and generator with Blockly
Blockly.common.defineBlocks({
  ...blocks,
  ...satBlocks
});
Object.assign(javascriptGenerator.forBlock, forBlock);

function initApi(interpreter: any, globalObject: any) {
  const groundStation = new GroundStation();

  interpreter.setProperty(
    globalObject,
    'sendPacket',
    interpreter.createAsyncFunction((packet : SpacePacket, 
      callback : (result : any) => void ) => {
        let nativePacket = interpreter.pseudoToNative(packet) as SpacePacket;

        if (nativePacket.data.isEncrypted) {
          nativePacket = groundStation.encryptPacket(nativePacket, 7);
        }

        fetch(`${SAT_BASE}/packet`, 
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nativePacket),
          })
          .then((res) => {
            if (!res.ok) {
              throw new Error(`Send packet failed: ${res.status} ${res.statusText}`)
            }
            return res.json();
          })
          .then((data) => {
            console.log(data);
            callback(interpreter.nativeToPseudo(data.response));
          })
          .catch((err) => {
            console.error(err);
            callback(interpreter.nativeToPseudo({ error: String(err) }));
          });
      }),
  );
  
  /*
  interpreter.setProperty(
    globalObject,
    'caesarEncrypt',
    interpreter.createNativeFunction((input : string | SpacePacket, shift : number) => {
      if (!(typeof input === "string")) {
        input = interpreter.pseudoToNative(input) as SpacePacket;
      }
      return sat.caesarEncrypt(input, shift);
    }),
  );
  
  interpreter.setProperty(
    globalObject,
    'encryptPacket',
    interpreter.createNativeFunction((packet : SpacePacket, shift: number) => {
      const nativePacket = interpreter.pseudoToNative(packet) as SpacePacket;
      return interpreter.nativeToPseudo(sat.encryptPacket(nativePacket, shift));
    }),
  );

  interpreter.setProperty(
    globalObject,
    'sendCommand',
    interpreter.createNativeFunction((packet : SpacePacket) => {
      const nativePacker = interpreter.pseudoToNative(packet) as SpacePacket;
      return interpreter.nativeToPseudo(sat.receivePacket(nativePacker));
    })
  )
    */
}

// Set up UI elements and inject Blockly
const codeDiv = document.getElementById('generatedCode')?.firstChild;
const outputDiv = document.getElementById('output');
const blocklyDiv = document.getElementById('blocklyDiv');

if (!blocklyDiv) {
  throw new Error(`div with id 'blocklyDiv' not found`);
}
const ws = Blockly.inject(blocklyDiv, {toolbox});

// This function resets the code and output divs, shows the
// generated code from the workspace, and evals the code.
// In a real application, you probably shouldn't use `eval`.
const runCode = () => {

  const code = javascriptGenerator.workspaceToCode(ws as Blockly.Workspace);
  if (codeDiv) codeDiv.textContent = code;

  if (outputDiv) outputDiv.innerHTML = '';

  // Wrap `eval` in a `try/catch` so that any runtime errors are
  // logged to the console, instead of failing quietly.
  try {
    const myInterpreter = new Interpreter(code, initApi);
    const step = () => {
      try {
        if (myInterpreter.run()) setTimeout(step, 10);
      } catch (error) {
        console.log(error);
      }
    };
    step();
  } catch (error) {
    console.log(error);
  }
};

const runButton = document.getElementById('runCode');
runButton?.addEventListener('click', runCode);

if (ws) {
  /*
  // Every time the workspace changes state, save the changes to storage.
  ws.addChangeListener((e: Blockly.Events.Abstract) => {
    // UI events are things like scrolling, zooming, etc.
    // No need to save after one of these.
    if (e.isUiEvent) return;
    save(ws);
  });
  */

  // Whenever the workspace changes meaningfully, run the code again.
  ws.addChangeListener((e: Blockly.Events.Abstract) => {
    // Don't run the code when the workspace finishes loading; we're
    // already running it once when the application starts.
    // Don't run the code during drags; we might have invalid state.
    if (
      e.isUiEvent ||
      e.type == Blockly.Events.FINISHED_LOADING ||
      ws.isDragging()
    ) {
      return;
    }
    const code = javascriptGenerator.workspaceToCode(ws as Blockly.Workspace);
    if (codeDiv) codeDiv.textContent = code;
  });
}
