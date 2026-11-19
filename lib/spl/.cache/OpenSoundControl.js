/*  Requires: ByteArray  */

sl.addType(
  false,
  "OscParameter",
  "OpenSoundControl",
  ["@Object", "@Store"],
  ["typeLetter", "value"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "OscParameter",
);

sl.copyTraitMethodsToType(
  "@Store",
  "OscParameter",
);

sl.addMethodToExistingType(
  "OscParameter",
  "OpenSoundControl",
  "OscParameter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "OscParameter",
  "OpenSoundControl",
  "identity",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "OscParameter",
  "OpenSoundControl",
  "encodeRecord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["type", _typeLetter_1(_self)], [
      "value",
      _value_1(_self),
    ]]);
  }, ["self"]),
  "{ :self |\n\t\t(\n\t\t\ttype: self.typeLetter,\n\t\t\tvalue: self.value\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "OpenSoundControl",
  "OscParameter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _OscParameter_2("b", _self);
  }, ["self"]),
  "{ :self |\n\t\tOscParameter('b', self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "OpenSoundControl",
  "byteArrayToOscParameter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _OscParameter_2("b", _self);
  }, ["self"]),
  "{ :self |\n\t\tOscParameter('b', self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "OpenSoundControl",
  "OscParameter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _OscParameter_2("i", _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _OscParameter_2("f", _self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSmallIntegerValuedNumber.if {\n\t\t\tOscParameter('i', self)\n\t\t} {\n\t\t\tOscParameter('f', self)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "OpenSoundControl",
  "floatToOscParameter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _OscParameter_2("i", _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _OscParameter_2("f", _self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSmallIntegerValuedNumber.if {\n\t\t\tOscParameter('i', self)\n\t\t} {\n\t\t\tOscParameter('f', self)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "OpenSoundControl",
  "OscParameter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _OscParameter_2("i", _SmallInteger_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tOscParameter('i', SmallInteger(self))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "OpenSoundControl",
  "integerToOscParameter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _OscParameter_2("i", _SmallInteger_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tOscParameter('i', SmallInteger(self))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "OpenSoundControl",
  "OscParameter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _OscParameter_2("s", _self);
  }, ["self"]),
  "{ :self |\n\t\tOscParameter('s', self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "OpenSoundControl",
  "stringToOscParameter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _OscParameter_2("s", _self);
  }, ["self"]),
  "{ :self |\n\t\tOscParameter('s', self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "OpenSoundControl",
  "OscParameter",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _initializeSlots_3(_newOscParameter_0(), _self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tnewOscParameter().initializeSlots(self, anObject)\n\t}",
);

sl.addType(
  false,
  "OscMessage",
  "OpenSoundControl",
  ["@Object", "@Store"],
  ["address", "parameterList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "OscMessage",
);

sl.copyTraitMethodsToType(
  "@Store",
  "OscMessage",
);

sl.addMethodToExistingType(
  "OscMessage",
  "OpenSoundControl",
  "encode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _basicEncodeOscMessage_1(_encodeRecord_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.encodeRecord.basicEncodeOscMessage\n\t}",
);

sl.addMethodToExistingType(
  "OscMessage",
  "OpenSoundControl",
  "encodeRecord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["address", _address_1(_self)], [
      "args",
      _collect_2(_parameterList_1(_self), _encodeRecord_1),
    ]]);
  }, ["self"]),
  "{ :self |\n\t\t(\n\t\t\taddress: self.address,\n\t\t\targs: self.parameterList.collect(encodeRecord/1)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "OpenSoundControl",
  "OscMessage",
  ["self", "parameterList"],
  sl.annotateFunction(function (_self, _parameterList) {
    /* Statements */
    return _initializeSlots_3(
      _newOscMessage_0(),
      _self,
      _collect_2(_parameterList, _OscParameter_1),
    );
  }, ["self", "parameterList"]),
  "{ :self :parameterList |\n\t\tnewOscMessage().initializeSlots(\n\t\t\tself,\n\t\t\tparameterList.collect(OscParameter/1)\n\t\t)\n\t}",
);

sl.addType(
  false,
  "OscBundle",
  "OpenSoundControl",
  ["@Object", "@Store"],
  ["time", "messageList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "OscBundle",
);

sl.copyTraitMethodsToType(
  "@Store",
  "OscBundle",
);

sl.addMethodToExistingType(
  "OscBundle",
  "OpenSoundControl",
  "encode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _basicEncodeOscBundle_1(_encodeRecord_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.encodeRecord.basicEncodeOscBundle\n\t}",
);

sl.addMethodToExistingType(
  "OscBundle",
  "OpenSoundControl",
  "encodeRecord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([[
      "timeTag",
      _Record_1([["native", _asterisk_2(_time_1(_self), 1000n)]]),
    ], ["packets", _collect_2(_messageList_1(_self), _encodeRecord_1)]]);
  }, ["self"]),
  "{ :self |\n\t\t(\n\t\t\ttimeTag: (native: self.time * 1000),\n\t\t\tpackets: self.messageList.collect(encodeRecord/1)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "OpenSoundControl",
  "OscBundle",
  ["self", "messageList"],
  sl.annotateFunction(function (_self, _messageList) {
    /* Statements */
    return _initializeSlots_3(_newOscBundle_0(), _self, _messageList);
  }, ["self", "messageList"]),
  "{ :self :messageList |\n\t\tnewOscBundle().initializeSlots(self, messageList)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "OpenSoundControl",
  "basicEncodeOscBundle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return osc.writeBundle(_self, { metadata: true });
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return osc.writeBundle(_self, { metadata: true });>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "OpenSoundControl",
  "basicEncodeOscMessage",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return osc.writeMessage(_self, { metadata: true });
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return osc.writeMessage(_self, { metadata: true });>\n\t}",
);
