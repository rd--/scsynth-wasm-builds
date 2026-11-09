sl.addType(
  true,
  "UgenGraph",
  "UgenGraph",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "UgenGraph",
);

sl.addMethodToExistingType(
  "UgenGraph",
  "UgenGraph",
  "constantList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.constantArray;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.constantArray>\n\t}",
);

sl.addMethodToExistingType(
  "UgenGraph",
  "UgenGraph",
  "controlList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.controlArray;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.controlArray>\n\t}",
);

sl.addMethodToExistingType(
  "UgenGraph",
  "UgenGraph",
  "encode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.graphEncodeSyndef(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return sc.graphEncodeSyndef(_self);>\n\t}",
);

sl.addMethodToExistingType(
  "UgenGraph",
  "UgenGraph",
  "name",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.name>\n\t}",
);

sl.addMethodToExistingType(
  "UgenGraph",
  "UgenGraph",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["name", "ugenList", "constantList", "controlList"];
  }, ["self"]),
  "{ :self |\n\t\t['name', 'ugenList', 'constantList', 'controlList']\n\t}",
);

sl.addMethodToExistingType(
  "UgenGraph",
  "UgenGraph",
  "send",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _message = _OscMessage_2("/d_recv", [_encode_1(_self)]);
    return _sendOsc_2(_scSynth_1(_system), _message);
  }, ["self"]),
  "{ :self |\n\t\tlet message = OscMessage('/d_recv', [self.encode]);\n\t\tsystem.scSynth.sendOsc(message)\n\t}",
);

sl.addMethodToExistingType(
  "UgenGraph",
  "UgenGraph",
  "ugenList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.ugenArray;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.ugenArray>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "UgenGraph",
  "UgenGraph",
  ["self", "ugen"],
  sl.annotateFunction(function (_self, _ugen) {
    /* Statements */
    return _ugenGraphAt_3(_self, _busOffset_1(_ugen), _ugen);
  }, ["self", "ugen"]),
  "{ :self :ugen |\n\t\tself.ugenGraphAt(\n\t\t\tugen.busOffset,\n\t\t\tugen\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "UgenGraph",
  "ugenGraphAt",
  ["self", "bus", "ugen"],
  sl.annotateFunction(function (_self, _bus, _ugen) {
    /* Primitive */
    return sc.makeUgenGraph(_self, sc.wrapOut(_bus, _ugen));
  }, ["self", "bus", "ugen"]),
  "{ :self :bus :ugen |\n\t\t<primitive: return sc.makeUgenGraph(_self, sc.wrapOut(_bus, _ugen));>\n\t}",
);
