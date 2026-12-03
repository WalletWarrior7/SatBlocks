/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import {javascriptGenerator, Order} from 'blockly/javascript';
import * as Blockly from 'blockly/core';
import { SpacePacket } from "../satellites/spacePacket";

// Export all the code generators for our custom blocks,
// but don't register them with Blockly yet.
// This file has no side effects!
export const forBlock = Object.create(null);

forBlock['add_text'] = function (block: Blockly.Block, generator: Blockly.CodeGenerator) {
  const text = generator.valueToCode(block, 'TEXT', Order.NONE) || "''";
  return `addText(${text});\n`;
};


// Sends a command to the satellite
// Use by creating a Space Packet with associated blocks and attaching it
javascriptGenerator.forBlock['send_command'] = function(block, generator) {
  const command = generator.valueToCode(block, 'SPACEPACKET', Order.NONE) || null;

  return `sendCommand(${command});\n`;
}

/*
// Requests telemetry data from the satellite
javascriptGenerator.forBlock['request_telemetry'] = function(block, generator) {
  const telemetry = generator.valueToCode(block, 'TELEMETRY', Order.NONE);

  const code = `requestTelemetry(${telemetry})`;
  return [code, Order.FUNCTION_CALL];
}
*/

// Used as a flag to specify the payload should be encrypted
javascriptGenerator.forBlock['encrypt_payload'] = function(block, generator) {
  return ['true', Order.ATOMIC];
}

// Assembles the packet for the telemetry get status and sends it
javascriptGenerator.forBlock['get_status'] = function(block, generator) {
  // Get the input type to see if payload should be encrypted
  const target = block.getInputTargetBlock('ENCRYPTED');
  const packet : SpacePacket = {
    priHeader : {version : 0, isTelecommand : false, sequenceCount : 0},
    data : { isEncrypted : target?.type === 'encrypt_payload' ? true : false, payload : "getStatus"}
  }

  let code;
  if (packet.data.isEncrypted) {
    code = `sendPacket(encryptPacket(${JSON.stringify(packet)}, 7))`;
  }
  else {
    code = `sendPacket(${JSON.stringify(packet)})`;
  }
  return [code, Order.FUNCTION_CALL];
}


/* Blocks for building a Space Packet */
javascriptGenerator.forBlock['create_space_packet'] = function(block, generator) {
  const priHeader = generator.valueToCode(block, 'PRIHEADER', Order.ATOMIC) || null;
  const dataField = generator.valueToCode(block, 'DATAFIELD', Order.ATOMIC) || null;

  const spacePacket = `{ priHeader : ${priHeader}, data : ${dataField} }`;

  return [spacePacket, Order.ATOMIC];
}

javascriptGenerator.forBlock['create_data_field'] = function(block, generator) {
  const isEncrypted = block.getInputTargetBlock('ENCRYPTION')?.type === 'encrypt_payload';
  const data = generator.valueToCode(block, 'DATA', Order.ATOMIC) || null;

  const dataField = `{ isEncrypted : ${isEncrypted}, payload : ${data} }`;

  return [dataField, Order.ATOMIC];
}

javascriptGenerator.forBlock['create_primary_header'] = function(block, generator) {
  const version = generator.valueToCode(block, 'VERSION', Order.ATOMIC) || null;
  const isTelecommand = block.getInputTargetBlock('TELECOMMAND')?.type === 'set_telecommand';
  const sequenceCount = generator.valueToCode(block, 'SEQUENCE', Order.ATOMIC) || null;

  const priHeader = `{ version : ${version}, isTelecommand : ${isTelecommand}, sequenceCount : ${sequenceCount}}`;

  return [priHeader, Order.ATOMIC];
}

javascriptGenerator.forBlock['set_data'] = function(block, generator) {
  const data = block.getFieldValue('DATA');

  if (data === "Enter Data") {
    return ['null', Order.ATOMIC];
  }

  return [JSON.stringify(data), Order.ATOMIC];
}

javascriptGenerator.forBlock['set_version'] = function(block, generator) {
  const version = block.getFieldValue('VERSION');

  if (version === "Enter Version") {
    return ['null', Order.ATOMIC];
  }

  return [JSON.stringify(version), Order.ATOMIC];
}

javascriptGenerator.forBlock['set_telecommand'] = function(block, generator) {
  return ['true', Order.ATOMIC];
}

javascriptGenerator.forBlock['set_sequence'] = function(block, generator) {
  const sequence = block.getFieldValue('SEQUENCE');

  if (sequence === "Enter Sequence Count") {
    return ['null', Order.ATOMIC];
  }

  return [JSON.stringify(sequence), Order.ATOMIC];
}