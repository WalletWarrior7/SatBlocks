import * as Blockly from 'blockly/core';

export const blocks = {
    
    /*
    'send_command': {
        init: function (this: Blockly.Block) {
            this.appendValueInput('COMMAND')
            .setCheck('String')
            .appendField('Send Command');
            this.setOutput(true, 'String');
            this.setInputsInline(true);
            this.setTooltip('');
            this.setHelpUrl('');
            this.setColour(225);
        }
    },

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
            this.setOutput(true, 'String');
            this.setInputsInline(true);
            this.setTooltip('');
            this.setHelpUrl('');
            this.setColour(180);
        }
    },

    'get_status': {
        init: function (this: Blockly.Block) {
            this.appendValueInput('ENCRYPTED')
            .setCheck('String')
            .appendField('Get Status');
            this.setOutput(true, null);
            this.setTooltip('');
            this.setHelpUrl('');
            this.setColour(225);
        }
    },

    'create_data_field': {
        init: function (this: Blockly.Block) {
            this.appendValueInput('ENCRYPTION')
            .appendField('Encrypted Status');
            this.appendValueInput('DATA')
            .appendField('Data Field');
            this.setOutput(true, null);
            this.setTooltip('');
            this.setHelpUrl('');
            this.setColour(15);
        }
    },

    'create_primary_header': {
        init: function (this: Blockly.Block) {
            this.appendValueInput('VERSION')
            .appendField('Version');
            this.appendValueInput('TELECOMMAND')
            .appendField('Telecommand');
            this.appendValueInput('SEQUENCE')
            .appendField('Sequence Count');
            this.setOutput(true, null);
            this.setTooltip('');
            this.setHelpUrl('');
            this.setColour(105);
        }
    },

    'create_space_packet': {
        init: function (this: Blockly.Block) {
            this.appendValueInput('PRIHEADER')
            .appendField('Primary Header');
            this.appendValueInput('DATAFIELD')
            .appendField('Data Field');
            this.setOutput(true, null);
            this.setTooltip('');
            this.setHelpUrl('');
            this.setColour(185);
        }
    },

    'set_data': {
        init: function (this: Blockly.Block) {
            this.appendDummyInput('DATA')
            .appendField('Set Data')
            .appendField(new Blockly.FieldTextInput('Enter Data'), 'DATA');
            this.setOutput(true, null);
            this.setTooltip('');
            this.setHelpUrl('');
            this.setColour(15);
        }
    },
}