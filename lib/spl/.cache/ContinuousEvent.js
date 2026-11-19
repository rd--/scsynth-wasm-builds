sl.addType(
  false,
  "ContinuousEvent",
  "ContinuousEvent",
  ["@Object"],
  ["signalList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ContinuousEvent",
);

sl.addMethodToExistingType(
  "ContinuousEvent",
  "ContinuousEvent",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_signalList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.signalList.copy\n\t}",
);

sl.addMethodToExistingType(
  "ContinuousEvent",
  "ContinuousEvent",
  "continuousEventToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_signalList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.signalList.copy\n\t}",
);

sl.addMethodToExistingType(
  "ContinuousEvent",
  "ContinuousEvent",
  "i",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 5n);
  }, ["self"]),
  "{ :self |\n\t\tself.signalList[5]\n\t}",
);

sl.addMethodToExistingType(
  "ContinuousEvent",
  "ContinuousEvent",
  "j",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 6n);
  }, ["self"]),
  "{ :self |\n\t\tself.signalList[6]\n\t}",
);

sl.addMethodToExistingType(
  "ContinuousEvent",
  "ContinuousEvent",
  "k",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 7n);
  }, ["self"]),
  "{ :self |\n\t\tself.signalList[7]\n\t}",
);

sl.addMethodToExistingType(
  "ContinuousEvent",
  "ContinuousEvent",
  "p",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 8n);
  }, ["self"]),
  "{ :self |\n\t\tself.signalList[8]\n\t}",
);

sl.addMethodToExistingType(
  "ContinuousEvent",
  "ContinuousEvent",
  "w",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.signalList[1]\n\t}",
);

sl.addMethodToExistingType(
  "ContinuousEvent",
  "ContinuousEvent",
  "x",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.signalList[2]\n\t}",
);

sl.addMethodToExistingType(
  "ContinuousEvent",
  "ContinuousEvent",
  "y",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 3n);
  }, ["self"]),
  "{ :self |\n\t\tself.signalList[3]\n\t}",
);

sl.addMethodToExistingType(
  "ContinuousEvent",
  "ContinuousEvent",
  "z",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 4n);
  }, ["self"]),
  "{ :self |\n\t\tself.signalList[4]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "ContinuousEvent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _assertIsOfSize_2(_self, 8n);
    return _initializeSlots_2(_newContinuousEvent_0(), _kr_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.assertIsOfSize(8);\n\t\tnewContinuousEvent().initializeSlots(self.kr) /* control rate? */\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "ContinuousEvent",
  "ContinuousEvent",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _ContinuousEvent_1([0n, 0n, 0n, 0n, 0n, 0n, 0n, 0n]);
  }, []),
  "{\n\t\tContinuousEvent[0 0 0 0 0 0 0 0]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "ContinuousEvent",
  "ContinuousEvent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ContinuousEvent_1([
      _atIfAbsent_3(
        _self,
        "w",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "x",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "y",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "z",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "i",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "j",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "k",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "p",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
    ]);
  }, ["self"]),
  "{ :self |\n\t\tContinuousEvent[\n\t\t\tself.atIfAbsent('w') { 0 },\n\t\t\tself.atIfAbsent('x') { 0 },\n\t\t\tself.atIfAbsent('y') { 0 },\n\t\t\tself.atIfAbsent('z') { 0 },\n\t\t\tself.atIfAbsent('i') { 0 },\n\t\t\tself.atIfAbsent('j') { 0 },\n\t\t\tself.atIfAbsent('k') { 0 },\n\t\t\tself.atIfAbsent('p') { 0 }\n\t\t]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "ContinuousEvent",
  "voicer",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _collect_2(
      _multiChannelExpand_1(_self),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _aBlock_1(_ContinuousEvent_1(_x));
      }, ["x"]),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.multiChannelExpand.collect { :x |\n\t\t\taBlock(ContinuousEvent(x))\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "voicer",
  ["part", "voice", "voiceBlock/1"],
  sl.annotateFunction(function (_part, _voice, _voiceBlock_1) {
    sl.splArityCheck(
      _voiceBlock_1,
      1,
      "Block definition: _part, _voice, _voiceBlock_1",
    ); /* Statements */
    return _toCollect_3(
      1n,
      _voice,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _bus = _voicerVoiceAddress_2(_part, _each);
        return _voiceBlock_1(_ContinuousEvent_1(_controlIn_2(8n, _bus)));
      }, ["each"]),
    );
  }, ["part", "voice", "voiceBlock/1"]),
  "{ :part :voice :voiceBlock/1 |\n\t\t1.toCollect(voice) { :each |\n\t\t\tlet bus = part.voicerVoiceAddress(each);\n\t\t\tContinuousEvent(\n\t\t\t\tcontrolIn(8, bus)\n\t\t\t).voiceBlock\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "voicer",
  ["part", "voice", "voiceBlock/1"],
  sl.annotateFunction(function (_part, _voice, _voiceBlock_1) {
    sl.splArityCheck(
      _voiceBlock_1,
      1,
      "Block definition: _part, _voice, _voiceBlock_1",
    ); /* Statements */
    return _toCollect_3(
      1n,
      _voice,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _bus = _voicerVoiceAddress_2(_part, _each);
        return _voiceBlock_1(_ContinuousEvent_1(_controlIn_2(8n, _bus)));
      }, ["each"]),
    );
  }, ["part", "voice", "voiceBlock/1"]),
  "{ :part :voice :voiceBlock/1 |\n\t\t1.toCollect(voice) { :each |\n\t\t\tlet bus = part.voicerVoiceAddress(each);\n\t\t\tContinuousEvent(\n\t\t\t\tcontrolIn(8, bus)\n\t\t\t).voiceBlock\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "voicerVoiceAddress",
  ["part", "voice"],
  sl.annotateFunction(function (_part, _voice) {
    /* Statements */
    let _addrZero = 13000n;
    let _maxEventParam = 10n;
    let _maxVoices = 24n;
    return _plusSign_2(
      _plusSign_2(
        _addrZero,
        _asterisk_2(
          _asterisk_2(_hyphenMinus_2(_part, 1n), _maxVoices),
          _maxEventParam,
        ),
      ),
      _asterisk_2(_hyphenMinus_2(_voice, 1n), _maxEventParam),
    );
  }, ["part", "voice"]),
  "{ :part :voice |\n\t\tlet addrZero = 13000;\n\t\tlet maxEventParam = 10;\n\t\tlet maxVoices = 24;\n\t\taddrZero + (part - 1 * maxVoices * maxEventParam) + (voice - 1 * maxEventParam)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "voicerVoiceAddress",
  ["part", "voice"],
  sl.annotateFunction(function (_part, _voice) {
    /* Statements */
    let _addrZero = 13000n;
    let _maxEventParam = 10n;
    let _maxVoices = 24n;
    return _plusSign_2(
      _plusSign_2(
        _addrZero,
        _asterisk_2(
          _asterisk_2(_hyphenMinus_2(_part, 1n), _maxVoices),
          _maxEventParam,
        ),
      ),
      _asterisk_2(_hyphenMinus_2(_voice, 1n), _maxEventParam),
    );
  }, ["part", "voice"]),
  "{ :part :voice |\n\t\tlet addrZero = 13000;\n\t\tlet maxEventParam = 10;\n\t\tlet maxVoices = 24;\n\t\taddrZero + (part - 1 * maxVoices * maxEventParam) + (voice - 1 * maxEventParam)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "voiceWriter",
  ["part", "numVoices", "voiceBlock/0"],
  sl.annotateFunction(function (_part, _numVoices, _voiceBlock_0) {
    sl.splArityCheck(
      _voiceBlock_0,
      0,
      "Block definition: _part, _numVoices, _voiceBlock_0",
    ); /* Statements */
    return _toCollect_3(
      1n,
      _numVoices,
      sl.annotateFunction(function (_voice) {
        /* Statements */
        return _controlOut_2(
          _voicerVoiceAddress_2(_part, _voice),
          _List_1(_ContinuousEvent_1(_voiceBlock_0())),
        );
      }, ["voice"]),
    );
  }, ["part", "numVoices", "voiceBlock/0"]),
  "{ :part :numVoices :voiceBlock/0 |\n\t\t1.toCollect(numVoices) { :voice |\n\t\t\tcontrolOut(\n\t\t\t\tpart.voicerVoiceAddress(voice),\n\t\t\t\tContinuousEvent(\n\t\t\t\t\tvoiceBlock()\n\t\t\t\t).List\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "voiceWriter",
  ["part", "numVoices", "voiceBlock/0"],
  sl.annotateFunction(function (_part, _numVoices, _voiceBlock_0) {
    sl.splArityCheck(
      _voiceBlock_0,
      0,
      "Block definition: _part, _numVoices, _voiceBlock_0",
    ); /* Statements */
    return _toCollect_3(
      1n,
      _numVoices,
      sl.annotateFunction(function (_voice) {
        /* Statements */
        return _controlOut_2(
          _voicerVoiceAddress_2(_part, _voice),
          _List_1(_ContinuousEvent_1(_voiceBlock_0())),
        );
      }, ["voice"]),
    );
  }, ["part", "numVoices", "voiceBlock/0"]),
  "{ :part :numVoices :voiceBlock/0 |\n\t\t1.toCollect(numVoices) { :voice |\n\t\t\tcontrolOut(\n\t\t\t\tpart.voicerVoiceAddress(voice),\n\t\t\t\tContinuousEvent(\n\t\t\t\t\tvoiceBlock()\n\t\t\t\t).List\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "keyDown",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyDown(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyDown(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "keyDown",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyDown(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyDown(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "keyDown",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyDown(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyDown(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "keyPitch",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyPitch(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyPitch(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "keyPitch",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyPitch(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyPitch(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "keyPitch",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyPitch(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyPitch(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "keyPressure",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyPressure(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyPressure(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "keyPressure",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyPressure(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyPressure(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "keyPressure",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyPressure(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyPressure(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "keyTimbre",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyTimbre(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyTimbre(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "keyTimbre",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyTimbre(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyTimbre(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "keyTimbre",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyTimbre(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyTimbre(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "keyVelocity",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyVelocity(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyVelocity(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "keyVelocity",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyVelocity(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyVelocity(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "keyVelocity",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyVelocity(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.KeyVelocity(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "penAngle",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenAngle(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenAngle(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "penAngle",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenAngle(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenAngle(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "penAngle",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenAngle(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenAngle(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "penDown",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenDown(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenDown(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "penDown",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenDown(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenDown(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "penDown",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenDown(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenDown(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "penRadius",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenRadius(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenRadius(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "penRadius",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenRadius(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenRadius(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "penRadius",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenRadius(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenRadius(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "penX",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenX(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenX(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "penX",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenX(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenX(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "penX",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenX(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenX(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "penY",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenY(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenY(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "penY",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenY(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenY(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "penY",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenY(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenY(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ContinuousEvent",
  "penZ",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenZ(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenZ(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ContinuousEvent",
  "penZ",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenZ(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenZ(_voiceNumber);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ContinuousEvent",
  "penZ",
  ["voiceNumber"],
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenZ(_voiceNumber);
  }, ["voiceNumber"]),
  "{ :voiceNumber |\n\t\t<primitive: return sc.PenZ(_voiceNumber);>\n\t}",
);
