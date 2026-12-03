import * as Blockly from 'blockly/core';

export const blocks = {
    'send_command': {
        init: function (this: Blockly.Block) {
            this.appendValueInput('SPACEPACKET')
            .setCheck('SpacePacket')
            .appendField('Input Command');
            this.setInputsInline(true);
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setTooltip('Send a space packet to the satellite');
            this.setHelpUrl('');
            this.setColour(225);
        }
    },

    /*
    'request_telemetry': {
        init: function (this: Blockly.Block) {
            this.appendValueInput('TELEMETRY')
            .setCheck('String')
            .appendField('Request Telemetry');
            this.setOutput(true, 'String');
            this.setInputsInline(true);
            this.setTooltip('');
            this.setHelpUrl('');
            this.setColour(225);
        }
    },
    */

    'encrypt_payload': {
        init: function (this: Blockly.Block) {
            this.appendDummyInput('ENCRYPTED')
            .appendField('Encrypt Payload')
            this.setOutput(true, 'EncryptFlag');
            this.setInputsInline(true);
            this.setTooltip('');
            this.setHelpUrl('');
            this.setColour(180);
        }
    },

    'get_status': {
        init: function (this: Blockly.Block) {
            this.appendValueInput('ENCRYPTED')
            .setCheck('EncryptFlag')
            .appendField('Get Status');
            this.setOutput(true, null);
            this.setTooltip('Sends the get status command to the satellite');
            this.setHelpUrl('');
            this.setColour(225);
        }
    },


    // Blocks for creating a space data packet
    'create_space_packet': {
        init: function (this: Blockly.Block) {
            this.appendValueInput('PRIHEADER')
            .setCheck('PrimaryHeader')
            .appendField('Primary Header');
            this.appendValueInput('DATAFIELD')
            .setCheck('DataField')
            .appendField('Data Field');
            this.setOutput(true, 'SpacePacket');
            this.setTooltip('Create the full space packet');
            this.setHelpUrl('');
            this.setColour(185);
        }
    },

    'create_data_field': {
        init: function (this: Blockly.Block) {
            this.appendValueInput('ENCRYPTION')
            .setCheck('EncryptFlag')
            .appendField('Encrypt Flag');
            this.appendValueInput('DATA')
            .setCheck('Data')
            .appendField('Data Field');
            this.setOutput(true, 'DataField');
            this.setTooltip('Create the data field of the space packet');
            this.setHelpUrl('');
            this.setColour(15);
        }
    },

    'create_primary_header': {
        init: function (this: Blockly.Block) {
            this.appendValueInput('VERSION')
            .setCheck('Version')
            .appendField('Version');
            this.appendValueInput('TELECOMMAND')
            .setCheck('TelecommandFlag')
            .appendField('Telecommand Flag');
            this.appendValueInput('SEQUENCE')
            .setCheck('Sequence')
            .appendField('Sequence Count');
            this.setOutput(true, 'PrimaryHeader');
            this.setTooltip('Create the primary header of the space packet');
            this.setHelpUrl('');
            this.setColour(105);
        }
    },

    'set_data': {
        init: function (this: Blockly.Block) {
            this.appendDummyInput('DATA')
            .appendField('Set Data')
            .appendField(new Blockly.FieldDropdown([
                ['Get Status', 'getStatus'],
                ['Get Stats', 'getStats'],
                ['Adjust Position', 'adjustPosition'],
                ['Change Voltage', 'changeVoltage']
            ]), 'DATA');
            this.setOutput(true, 'Data');
            this.setTooltip('Select what the satellite should do');
            this.setHelpUrl('');
            this.setColour(15);
        }
    },

    'set_version': {
        init: function (this: Blockly.Block) {
            this.appendDummyInput('VERSION')
            .appendField('Set Version')
            .appendField(new Blockly.FieldNumber(0, 0, 7, 1), 'VERSION');
            this.setOutput(true, 'Version');
            this.setTooltip('Packet version number');
            this.setHelpUrl('');
            this.setColour(105);
        }
    },

    'set_telecommand': {
        init: function (this: Blockly.Block) {
            this.appendDummyInput('ISTELECOMMAND')
            .appendField('Set to Telecommand')
            this.setOutput(true, 'TelecommandFlag');
            this.setInputsInline(true);
            this.setTooltip('Determines if the packet is a telecommand or telemetry request');
            this.setHelpUrl('');
            this.setColour(105);
        }
    },

    'set_sequence': {
        init: function (this: Blockly.Block) {
            this.appendDummyInput('SEQUENCE')
            .appendField('Set Sequence Count')
            .appendField(new Blockly.FieldNumber(0, 0, 1024, 1), 'SEQUENCE');
            this.setOutput(true, 'Sequence');
            this.setTooltip('Counts the order in which packets should go');
            this.setHelpUrl('');
            this.setColour(105);
        }
    },
}