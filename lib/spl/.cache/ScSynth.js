/*  Requires: Ugen  */

sl.addType(
  true,
  "ScSynth",
  "ScSynth",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ScSynth",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "addOscListener",
  ["self", "address", "onMessage"],
  sl.annotateFunction(function (_self, _address, _onMessage) {
    /* Primitive */
    _self.addOscListener(_address, _onMessage);
    /* Statements */
    return _onMessage;
  }, ["self", "address", "onMessage"]),
  "{ :self :address :onMessage |\n\t\t<primitive:\n\t\t_self.addOscListener(_address, _onMessage);\n\t\t>\n\t\tonMessage\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "connect",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.connect();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.connect();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "isConnected",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.isConnected();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.isConnected();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "mainOrientation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _preference_3(_system, "ScSynth/Outputs/Main/FrontIsVertex", false),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.5;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tsystem.preference('ScSynth/Outputs/Main/FrontIsVertex', false).if {\n\t\t\t0\n\t\t} {\n\t\t\t0.5\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "mainOutputs",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _preference_3(_system, "ScSynth/Outputs/Main/NumberOfChannels", 2n);
  }, ["self"]),
  "{ :self |\n\t\tsystem.preference('ScSynth/Outputs/Main/NumberOfChannels', 2)\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "options",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.options;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.options;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "oscListeners",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.oscListeners;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.oscListeners;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["options", "oscListeners", "readyState", "status", "useIoUgens"];
  }, ["self"]),
  "{ :self |\n\t\t['options', 'oscListeners', 'readyState', 'status', 'useIoUgens']\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "readyState",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.readyState;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.readyState;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "removeOscListener",
  ["self", "address", "onMessage/1"],
  sl.annotateFunction(function (_self, _address, _onMessage_1) {
    sl.splArityCheck(
      _onMessage_1,
      1,
      "Block definition: _self, _address, _onMessage_1",
    ); /* Primitive */
    _self.removeOscListener(_address, _onMessage_1);
    /* Statements */
    return _onMessage_1;
  }, ["self", "address", "onMessage/1"]),
  "{ :self :address :onMessage/1 |\n\t\t<primitive:\n\t\t_self.removeOscListener(_address, _onMessage_1);\n\t\t>\n\t\tonMessage/1\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "reset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.reset();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.reset();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "sendOsc",
  ["self", "oscPacket"],
  sl.annotateFunction(function (_self, _oscPacket) {
    /* Primitive */
    return _self.sendOsc(_encodeRecord_1(_oscPacket));
  }, ["self", "oscPacket"]),
  "{ :self :oscPacket |\n\t\t<primitive:\n\t\treturn _self.sendOsc(_encodeRecord_1(_oscPacket));\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "setControl",
  ["self", "index", "value"],
  sl.annotateFunction(function (_self, _index, _value) {
    /* Statements */
    return _sendOsc_2(_self, _OscMessage_2("/c_set", [_index, _value]));
  }, ["self", "index", "value"]),
  "{ :self :index :value |\n\t\tself.sendOsc(OscMessage('/c_set', [index, value]))\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "status",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.status;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.status;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "useIoUgens",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.useIoUgens;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.useIoUgens;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ScSynth",
  "ScSynth",
  "useWebSocket",
  ["self", "address"],
  sl.annotateFunction(function (_self, _address) {
    /* Primitive */
    return sc.scSynthUseWebSocket(_self, _address);
  }, ["self", "address"]),
  "{ :self :address |\n\t\t<primitive:\n\t\treturn sc.scSynthUseWebSocket(_self, _address);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "ScSynth",
  "scSynth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return globalScSynth;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn globalScSynth;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "lessThanSignExclamationMark",
  ["self", "aUgen"],
  sl.annotateFunction(function (_self, _aUgen) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isUgen_1(_aUgen),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_numberOfChannels_1(_scUgen_1(_aUgen)), 0n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _multipleRootGraph_2(_self, _aUgen);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _firstArg_2(_self, _aUgen);
      }, []),
    );
  }, ["self", "aUgen"]),
  "{ :self :aUgen |\n\t\t(\n\t\t\taUgen.isUgen & {\n\t\t\t\taUgen.scUgen.numberOfChannels = 0\n\t\t\t}\n\t\t).if {\n\t\t\tself.multipleRootGraph(aUgen)\n\t\t} {\n\t\t\tfirstArg(self, aUgen)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "lessThanSignExclamationMark",
  ["self", "aUgen"],
  sl.annotateFunction(function (_self, _aUgen) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isUgen_1(_aUgen),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_numberOfChannels_1(_scUgen_1(_aUgen)), 0n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _multipleRootGraph_2(_self, _aUgen);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _firstArg_2(_self, _aUgen);
      }, []),
    );
  }, ["self", "aUgen"]),
  "{ :self :aUgen |\n\t\t(\n\t\t\taUgen.isUgen & {\n\t\t\t\taUgen.scUgen.numberOfChannels = 0\n\t\t\t}\n\t\t).if {\n\t\t\tself.multipleRootGraph(aUgen)\n\t\t} {\n\t\t\tfirstArg(self, aUgen)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "drawUgenGraph",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _scSynDefFileName = "/tmp/splDraw.scsyndef";
    _writeScSynDefFile_3(_self, "Anonymous", _scSynDefFileName);
    return _systemCommand_3(_system, "hsc3-dot", [
      "scsyndef-draw",
      _scSynDefFileName,
    ]);
  }, ["self"]),
  "{ :self |\n\t\tlet scSynDefFileName = '/tmp/splDraw.scsyndef';\n\t\tself.writeScSynDefFile(\n\t\t\t'Anonymous',\n\t\t\tscSynDefFileName\n\t\t);\n\t\tsystem.systemCommand(\n\t\t\t'hsc3-dot',\n\t\t\t[\n\t\t\t\t'scsyndef-draw',\n\t\t\t\tscSynDefFileName\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "drawUgenGraph",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _scSynDefFileName = "/tmp/splDraw.scsyndef";
    _writeScSynDefFile_3(_self, "Anonymous", _scSynDefFileName);
    return _systemCommand_3(_system, "hsc3-dot", [
      "scsyndef-draw",
      _scSynDefFileName,
    ]);
  }, ["self"]),
  "{ :self |\n\t\tlet scSynDefFileName = '/tmp/splDraw.scsyndef';\n\t\tself.writeScSynDefFile(\n\t\t\t'Anonymous',\n\t\t\tscSynDefFileName\n\t\t);\n\t\tsystem.systemCommand(\n\t\t\t'hsc3-dot',\n\t\t\t[\n\t\t\t\t'scsyndef-draw',\n\t\t\t\tscSynDefFileName\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "isOutputSignal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.isOutputSignal(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.isOutputSignal(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "isOutputSignal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.isOutputSignal(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.isOutputSignal(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "kr",
  ["aUgen"],
  sl.annotateFunction(function (_aUgen) {
    /* Primitive */
    return sc.kr(_aUgen);
  }, ["aUgen"]),
  "{ :aUgen |\n\t\t<primitive:\n\t\treturn sc.kr(_aUgen);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "kr",
  ["aUgen"],
  sl.annotateFunction(function (_aUgen) {
    /* Primitive */
    return sc.kr(_aUgen);
  }, ["aUgen"]),
  "{ :aUgen |\n\t\t<primitive:\n\t\treturn sc.kr(_aUgen);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "multipleRootGraph",
  ["self", "aUgen"],
  sl.annotateFunction(function (_self, _aUgen) {
    /* Primitive */
    return sc.multipleRootGraph(_self, _aUgen);
  }, ["self", "aUgen"]),
  "{ :self :aUgen |\n\t\t<primitive:\n\t\treturn sc.multipleRootGraph(_self, _aUgen);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "multipleRootGraph",
  ["self", "aUgen"],
  sl.annotateFunction(function (_self, _aUgen) {
    /* Primitive */
    return sc.multipleRootGraph(_self, _aUgen);
  }, ["self", "aUgen"]),
  "{ :self :aUgen |\n\t\t<primitive:\n\t\treturn sc.multipleRootGraph(_self, _aUgen);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "play",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _playAt_2(_self, _sessionTime_1(_system));
  }, ["self"]),
  "{ :self |\n\t\tself.playAt(system.sessionTime)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "play",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _playAt_2(_self, _sessionTime_1(_system));
  }, ["self"]),
  "{ :self |\n\t\tself.playAt(system.sessionTime)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "playAt",
  ["self", "sessionTimeInSeconds"],
  sl.annotateFunction(function (_self, _sessionTimeInSeconds) {
    /* Statements */
    return _if_3(
      _isOutputSignal_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _latency = 0.2;
        return _uncheckedPlayAt_2(
          _self,
          _plusSign_2(_sessionTimeInSeconds, _latency),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("playAt: not ouput signal?");
      }, []),
    );
  }, ["self", "sessionTimeInSeconds"]),
  "{ :self :sessionTimeInSeconds |\n\t\tself.isOutputSignal.if {\n\t\t\tlet latency = 0.2; /* Preferences */\n\t\t\tself.uncheckedPlayAt(sessionTimeInSeconds + latency)\n\t\t} {\n\t\t\t'playAt: not ouput signal?'.error\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "playAt",
  ["self", "sessionTimeInSeconds"],
  sl.annotateFunction(function (_self, _sessionTimeInSeconds) {
    /* Statements */
    return _if_3(
      _isOutputSignal_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _latency = 0.2;
        return _uncheckedPlayAt_2(
          _self,
          _plusSign_2(_sessionTimeInSeconds, _latency),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("playAt: not ouput signal?");
      }, []),
    );
  }, ["self", "sessionTimeInSeconds"]),
  "{ :self :sessionTimeInSeconds |\n\t\tself.isOutputSignal.if {\n\t\t\tlet latency = 0.2; /* Preferences */\n\t\t\tself.uncheckedPlayAt(sessionTimeInSeconds + latency)\n\t\t} {\n\t\t\t'playAt: not ouput signal?'.error\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "print",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.prettyPrintSyndefOf(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.prettyPrintSyndefOf(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "print",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.prettyPrintSyndefOf(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.prettyPrintSyndefOf(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "renderSoundFile",
  ["self", "fileName", "duration"],
  sl.annotateFunction(function (_self, _fileName, _duration) {
    /* Statements */
    let _scSynDefFileName = "/tmp/renderSoundFile.scsyndef";
    let _numberOfChannels = _if_3(
      _isCollection_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
    _writeScSynDefFile_3(_self, "Anonymous", _scSynDefFileName);
    return _error_2(_self, "not implemented");
  }, ["self", "fileName", "duration"]),
  "{ :self :fileName :duration |\n\t\tlet scSynDefFileName = '/tmp/renderSoundFile.scsyndef';\n\t\tlet numberOfChannels = self.isCollection.if {\n\t\t\tself.size\n\t\t} {\n\t\t\t1\n\t\t};\n\t\tself.writeScSynDefFile(\n\t\t\t'Anonymous',\n\t\t\tscSynDefFileName\n\t\t);\n\t\tself.error('not implemented')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "renderSoundFile",
  ["self", "fileName", "duration"],
  sl.annotateFunction(function (_self, _fileName, _duration) {
    /* Statements */
    let _scSynDefFileName = "/tmp/renderSoundFile.scsyndef";
    let _numberOfChannels = _if_3(
      _isCollection_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
    _writeScSynDefFile_3(_self, "Anonymous", _scSynDefFileName);
    return _error_2(_self, "not implemented");
  }, ["self", "fileName", "duration"]),
  "{ :self :fileName :duration |\n\t\tlet scSynDefFileName = '/tmp/renderSoundFile.scsyndef';\n\t\tlet numberOfChannels = self.isCollection.if {\n\t\t\tself.size\n\t\t} {\n\t\t\t1\n\t\t};\n\t\tself.writeScSynDefFile(\n\t\t\t'Anonymous',\n\t\t\tscSynDefFileName\n\t\t);\n\t\tself.error('not implemented')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "soundPlot",
  ["self", "duration"],
  sl.annotateFunction(function (_self, _duration) {
    /* Statements */
    let _scSynDefFileName = "/tmp/splPlot.scsyndef";
    let _numberOfChannels = _if_3(
      _isCollection_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
    _writeScSynDefFile_3(_self, "Anonymous", _scSynDefFileName);
    return _systemCommand_3(_system, "hsc3-plot", [
      "scsyndef",
      _scSynDefFileName,
      _printString_1(_numberOfChannels),
      _printString_1(_duration),
    ]);
  }, ["self", "duration"]),
  "{ :self :duration |\n\t\tlet scSynDefFileName = '/tmp/splPlot.scsyndef';\n\t\tlet numberOfChannels = self.isCollection.if {\n\t\t\tself.size\n\t\t} {\n\t\t\t1\n\t\t};\n\t\tself.writeScSynDefFile(\n\t\t\t'Anonymous',\n\t\t\tscSynDefFileName\n\t\t);\n\t\tsystem.systemCommand(\n\t\t\t'hsc3-plot',\n\t\t\t[\n\t\t\t\t'scsyndef',\n\t\t\t\tscSynDefFileName,\n\t\t\t\tnumberOfChannels.printString,\n\t\t\t\tduration.printString\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "soundPlot",
  ["self", "duration"],
  sl.annotateFunction(function (_self, _duration) {
    /* Statements */
    let _scSynDefFileName = "/tmp/splPlot.scsyndef";
    let _numberOfChannels = _if_3(
      _isCollection_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
    _writeScSynDefFile_3(_self, "Anonymous", _scSynDefFileName);
    return _systemCommand_3(_system, "hsc3-plot", [
      "scsyndef",
      _scSynDefFileName,
      _printString_1(_numberOfChannels),
      _printString_1(_duration),
    ]);
  }, ["self", "duration"]),
  "{ :self :duration |\n\t\tlet scSynDefFileName = '/tmp/splPlot.scsyndef';\n\t\tlet numberOfChannels = self.isCollection.if {\n\t\t\tself.size\n\t\t} {\n\t\t\t1\n\t\t};\n\t\tself.writeScSynDefFile(\n\t\t\t'Anonymous',\n\t\t\tscSynDefFileName\n\t\t);\n\t\tsystem.systemCommand(\n\t\t\t'hsc3-plot',\n\t\t\t[\n\t\t\t\t'scsyndef',\n\t\t\t\tscSynDefFileName,\n\t\t\t\tnumberOfChannels.printString,\n\t\t\t\tduration.printString\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "uncheckedPlayAt",
  ["self", "sessionTimeInSeconds"],
  sl.annotateFunction(function (_self, _sessionTimeInSeconds) {
    /* Primitive */
    globalScSynth.playUgenAt(
      _self,
      _busOffset_1(_self),
      -1,
      1,
      [],
      _sessionTimeInSeconds,
    );
  }, ["self", "sessionTimeInSeconds"]),
  "{ :self :sessionTimeInSeconds |\n\t\t<primitive:\n\t\tglobalScSynth.playUgenAt(\n\t\t\t_self,\n\t\t\t_busOffset_1(_self),\n\t\t\t-1,\n\t\t\t1,\n\t\t\t[],\n\t\t\t_sessionTimeInSeconds\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "uncheckedPlayAt",
  ["self", "sessionTimeInSeconds"],
  sl.annotateFunction(function (_self, _sessionTimeInSeconds) {
    /* Primitive */
    globalScSynth.playUgenAt(
      _self,
      _busOffset_1(_self),
      -1,
      1,
      [],
      _sessionTimeInSeconds,
    );
  }, ["self", "sessionTimeInSeconds"]),
  "{ :self :sessionTimeInSeconds |\n\t\t<primitive:\n\t\tglobalScSynth.playUgenAt(\n\t\t\t_self,\n\t\t\t_busOffset_1(_self),\n\t\t\t-1,\n\t\t\t1,\n\t\t\t[],\n\t\t\t_sessionTimeInSeconds\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "writeScSynDefFile",
  ["self", "scSynDefName", "scSynDefFileName"],
  sl.annotateFunction(function (_self, _scSynDefName, _scSynDefFileName) {
    /* Statements */
    let _graphDef = _encodeUgenAt_3(_scSynDefName, _busOffset_1(_self), _self);
    return _writeBinaryFile_3(_system, _scSynDefFileName, _graphDef);
  }, ["self", "scSynDefName", "scSynDefFileName"]),
  "{ :self :scSynDefName :scSynDefFileName |\n\t\tlet graphDef = scSynDefName.encodeUgenAt(self.busOffset, self);\n\t\tsystem.writeBinaryFile(scSynDefFileName, graphDef)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "ScSynth",
  "writeScSynDefFile",
  ["self", "scSynDefName", "scSynDefFileName"],
  sl.annotateFunction(function (_self, _scSynDefName, _scSynDefFileName) {
    /* Statements */
    let _graphDef = _encodeUgenAt_3(_scSynDefName, _busOffset_1(_self), _self);
    return _writeBinaryFile_3(_system, _scSynDefFileName, _graphDef);
  }, ["self", "scSynDefName", "scSynDefFileName"]),
  "{ :self :scSynDefName :scSynDefFileName |\n\t\tlet graphDef = scSynDefName.encodeUgenAt(self.busOffset, self);\n\t\tsystem.writeBinaryFile(scSynDefFileName, graphDef)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "ScSynth",
  "localControls",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _Record_1(sc.localControls(_self));
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _Record_1(sc.localControls(_self));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "ScSynth",
  "overlapTexture",
  ["self", "sustainTime", "transitionTime", "overlap"],
  sl.annotateFunction(
    function (_self, _sustainTime, _transitionTime, _overlap) {
      /* Statements */
      return _overlapTextureList_4(
        _self,
        _sustainTime,
        _transitionTime,
        _overlap,
      );
    },
    ["self", "sustainTime", "transitionTime", "overlap"],
  ),
  "{ :self :sustainTime :transitionTime :overlap |\n\t\tself.overlapTextureList(sustainTime, transitionTime, overlap)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "ScSynth",
  "overlapTextureList",
  ["self", "sustainTime", "transitionTime", "overlap"],
  sl.annotateFunction(
    function (_self, _sustainTime, _transitionTime, _overlap) {
      /* Primitive */
      return sc.OverlapTextureArray(
        _self,
        _sustainTime,
        _transitionTime,
        _overlap,
      );
    },
    ["self", "sustainTime", "transitionTime", "overlap"],
  ),
  "{ :self :sustainTime :transitionTime :overlap |\n\t\t<primitive:\n\t\treturn sc.OverlapTextureArray(_self, _sustainTime, _transitionTime, _overlap);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "ScSynth",
  "xFadeTexture",
  ["self", "sustainTime", "transitionTime"],
  sl.annotateFunction(function (_self, _sustainTime, _transitionTime) {
    /* Primitive */
    return sc.XFadeTexture(_self, _sustainTime, _transitionTime);
  }, ["self", "sustainTime", "transitionTime"]),
  "{ :self :sustainTime :transitionTime |\n\t\t<primitive:\n\t\treturn sc.XFadeTexture(_self, _sustainTime, _transitionTime);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ScSynth",
  "sfAcquire",
  ["self", "numberOfChannels", "channelIndices"],
  sl.annotateFunction(function (_self, _numberOfChannels, _channelIndices) {
    /* Primitive */
    return sc.SfAcquire(_self, _numberOfChannels, _channelIndices);
  }, ["self", "numberOfChannels", "channelIndices"]),
  "{ :self :numberOfChannels :channelIndices |\n\t\t<primitive:\n\t\treturn sc.SfAcquire(_self, _numberOfChannels, _channelIndices);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ScSynth",
  "sfAcquire1",
  ["self", "numberOfChannels", "channelIndex"],
  sl.annotateFunction(function (_self, _numberOfChannels, _channelIndex) {
    /* Statements */
    return _first_1(_sfAcquire_3(_self, _numberOfChannels, [_channelIndex]));
  }, ["self", "numberOfChannels", "channelIndex"]),
  "{ :self :numberOfChannels :channelIndex |\n\t\tsfAcquire(self, numberOfChannels, [channelIndex]).first\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ScSynth",
  "sfAcquireMono",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_sfAcquire_3(_self, 1n, [1n]));
  }, ["self"]),
  "{ :self |\n\t\tsfAcquire(self, 1, [1]).first\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ScSynth",
  "sfAcquireStereo",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sfAcquire_3(_self, 2n, [1n, 2n]);
  }, ["self"]),
  "{ :self |\n\t\tsfAcquire(self, 2, [1, 2])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "localBuf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        return _uncheckedLocalBuf_1(_Float_1(_v));
      }, ["v"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :v |\n\t\t\tFloat(v).uncheckedLocalBuf\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScSynth",
  "uncheckedLocalBuf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.asLocalBuf(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.asLocalBuf(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "ScSynth",
  "exclamationMarkGreaterThanSign",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _mix_1(_exclamationMark_2(_self, _anInteger));
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tmix(self ! anInteger)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "ScSynth",
  "exclamationMarkCircumflexAccent",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _splay_1(_exclamationMark_2(_self, _anInteger));
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tsplay(self ! anInteger)\n\t}",
);
