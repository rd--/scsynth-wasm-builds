sl.extendTypeOrTraitWithMethod(
  "MIDIAccess",
  "MidiMonitorMenu",
  "midiPortListEntries",
  ["self", "onSelect/2"],
  sl.annotateFunction(function (_self, _onSelect_2) {
    sl.splArityCheck(
      _onSelect_2,
      2,
      "Block definition: _self, _onSelect_2",
    ); /* Statements */
    return _collect_2(
      _plusSignPlusSign_2(
        _ports_1(_inputs_1(_self)),
        _ports_1(_outputs_1(_self)),
      ),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _MenuItem_3(
          _plusSignPlusSign_2(
            _plusSignPlusSign_2(_type_1(_each), "/"),
            _name_1(_each),
          ),
          null,
          sl.annotateFunction(function (_event) {
            /* Statements */
            return _onSelect_2(_each, _event);
          }, ["event"]),
        );
      }, ["each"]),
    );
  }, ["self", "onSelect/2"]),
  "{ :self :onSelect/2 |\n\t\t(self.inputs.ports ++ self.outputs.ports).collect { :each |\n\t\t\tMenuItem(each.type ++ '/' ++ each.name, nil) { :event |\n\t\t\t\tonSelect(each, event)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "MidiMonitorMenu",
  "midiMonitorOn",
  ["self", "midiPort", "event"],
  sl.annotateFunction(function (_self, _midiPort, _event) {
    /* Statements */
    let _textEditor = _TextEditor_4(
      _self,
      _plusSignPlusSign_2("Midi Monitor On ", _name_1(_midiPort)),
      "text/plain",
      "",
    );
    let _messages = [];
    let _onMidiMessage_1 = sl.annotateFunction(function (_midiMessageEvent) {
      /* Statements */
      let _byteList = _data_1(_midiMessageEvent);
      _addInPlace_2(_messages, _midiMessageEvent);
      _ifTrue_2(
        _ampersand_2(
          _equalsSign_2(_size_1(_byteList), 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_at_2(_byteList, 1n), 176n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _setControl_3(
            _scSynth_1(_system),
            _plusSign_2(11000n, _at_2(_byteList, 2n)),
            _solidus_2(_at_2(_byteList, 3n), 127n),
          );
        }, []),
      );
      return _setEditorText_2(
        _textEditor,
        _unlines_1(
          _collect_2(
            _last_2(_messages, _min_2(25n, _size_1(_messages))),
            sl.annotateFunction(function (_midi) {
              /* Statements */
              return _printString_1(_data_1(_midi));
            }, ["midi"]),
          ),
        ),
      );
    }, ["midiMessageEvent"]);
    sl.splArityCheck(_onMidiMessage_1, 1, "Initializer: _onMidiMessage_1");
    let _frame = _addFrame_3(_self, _textEditor, _event);
    _editableMutateInPlace_2(_textEditor, false);
    _addEventListener_3(_midiPort, "midimessage", _onMidiMessage_1);
    _addEventListener_3(
      _frame,
      "close",
      sl.annotateFunction(function (_unusedEvent) {
        /* Statements */
        return _removeEventListener_3(
          _midiPort,
          "midimessage",
          _onMidiMessage_1,
        );
      }, ["unusedEvent"]),
    );
    return _frame;
  }, ["self", "midiPort", "event"]),
  "{ :self :midiPort :event |\n\t\tlet textEditor = self.TextEditor(\n\t\t\t'Midi Monitor On ' ++ midiPort.name,\n\t\t\t'text/plain',\n\t\t\t''\n\t\t);\n\t\tlet messages = [];\n\t\tlet onMidiMessage = { :midiMessageEvent |\n\t\t\tlet byteList = midiMessageEvent.data;\n\t\t\tmessages.add!(midiMessageEvent);\n\t\t\t/* Temporary: write cc data to Sc known buses */\n\t\t\t(byteList.size = 3 & {\n\t\t\t\tbyteList[1] = 176\n\t\t\t}).ifTrue {\n\t\t\t\tsystem.scSynth.setControl(11000 + byteList[2], byteList[3] / 127)\n\t\t\t};\n\t\t\ttextEditor.setEditorText(messages.last(25.min(messages.size)).collect { :midi |\n\t\t\t\tmidi.data.printString\n\t\t\t}.unlines)\n\t\t};\n\t\tlet frame = self.addFrame(textEditor, event);\n\t\ttextEditor.editable := false;\n\t\tmidiPort.addEventListener('midimessage', onMidiMessage/1);\n\t\tframe.addEventListener('close') { :unusedEvent |\n\t\t\tmidiPort.removeEventListener('midimessage', onMidiMessage/1)\n\t\t};\n\t\tframe\n\t}",
);

sl.addType(
  false,
  "MidiMonitorMenu",
  "MidiMonitorMenu",
  ["@Object", "@SmallKansan"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "MidiMonitorMenu",
);

sl.copyTraitMethodsToType(
  "@SmallKansan",
  "MidiMonitorMenu",
);

sl.addMethodToExistingType(
  "MidiMonitorMenu",
  "MidiMonitorMenu",
  "openIn",
  ["self", "smallKansas", "event"],
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _then_2(
      _midiAccess_1(_smallKansas),
      sl.annotateFunction(function (_midiAccess) {
        /* Statements */
        let _onSelect_2 = sl.annotateFunction(function (_midiPort, _event) {
          /* Statements */
          return _midiMonitorOn_3(_smallKansas, _midiPort, _event);
        }, ["midiPort", "event"]);
        sl.splArityCheck(_onSelect_2, 2, "Initializer: _onSelect_2");
        let _menu = _Menu_2(
          "Midi Monitor Menu",
          _midiPortListEntries_2(_midiAccess, _onSelect_2),
        );
        _isTransientMutateInPlace_2(_menu, true);
        return _addFrameWithAnimator_5(
          _smallKansas,
          _menu,
          _event,
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _setEntries_2(
              _menu,
              _midiPortListEntries_2(_midiAccess, _onSelect_2),
            );
          }, []),
        );
      }, ["midiAccess"]),
    );
  }, ["self", "smallKansas", "event"]),
  "{ :self :smallKansas :event |\n\t\tsmallKansas.midiAccess.then { :midiAccess |\n\t\t\tlet onSelect = { :midiPort :event |\n\t\t\t\tsmallKansas.midiMonitorOn(midiPort, event)\n\t\t\t};\n\t\t\tlet menu = Menu(\n\t\t\t\t'Midi Monitor Menu',\n\t\t\t\tmidiAccess.midiPortListEntries(onSelect/2)\n\t\t\t);\n\t\t\tmenu.isTransient := true;\n\t\t\tsmallKansas.addFrameWithAnimator(menu, event, 1) {\n\t\t\t\tmenu.setEntries(midiAccess.midiPortListEntries(onSelect/2))\n\t\t\t}\n\t\t}\n\t}",
);
