sl.addType(
  true,
  "Ugen",
  "Ugen",
  ["@Object", "@Number"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Ugen",
);

sl.copyTraitMethodsToType(
  "@Number",
  "Ugen",
);

sl.addMethodToExistingType(
  "Ugen",
  "Ugen",
  "adaptToIntegerAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _adaptToNumberAndApply_3(_self, _Float_1(_operand), _aBlock_2);
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\tadaptToNumberAndApply(self, Float(operand), aBlock/2)\n\t}",
);

sl.addMethodToExistingType(
  "Ugen",
  "Ugen",
  "adaptToNumberAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Primitive */
    return sl.applyGenericAt(
      sl.nameWithoutArity(_aBlock_2.name),
      [_operand, _self],
      "Ugen",
    );
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\t<primitive:\n\t\treturn sl.applyGenericAt(\n\t\t\tsl.nameWithoutArity(_aBlock_2.name),\n\t\t\t[_operand, _self],\n\t\t\t'Ugen'\n\t\t);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Ugen",
  "Ugen",
  "adaptToFractionAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _adaptToNumberAndApply_3(_self, _Float_1(_operand), _aBlock_2);
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\tadaptToNumberAndApply(self, Float(operand), aBlock/2)\n\t}",
);

sl.addMethodToExistingType(
  "Ugen",
  "Ugen",
  "isScalar",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
  "{ :self |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Ugen",
  "Ugen",
  "port",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.port;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.port>\n\t}",
);

sl.addMethodToExistingType(
  "Ugen",
  "Ugen",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2([
      _printString_1(_scUgen_1(_self)),
      _printString_1(_port_1(_self)),
    ], ":");
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\tself.scUgen.printString,\n\t\t\tself.port.printString\n\t\t].stringIntercalate(':')\n\t}",
);

sl.addMethodToExistingType(
  "Ugen",
  "Ugen",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["scUgen", "port"];
  }, ["self"]),
  "{ :self |\n\t\t['scUgen', 'port']\n\t}",
);

sl.addMethodToExistingType(
  "Ugen",
  "Ugen",
  "scUgen",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.scUgen;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.scUgen>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Ugen",
  "encodeUgen",
  ["self", "ugen"],
  sl.annotateFunction(function (_self, _ugen) {
    /* Statements */
    return _encodeUgenAt_3(_self, _busOffset_1(_ugen), _ugen);
  }, ["self", "ugen"]),
  "{ :self :ugen |\n\t\tself.encodeUgenAt(\n\t\t\tugen.busOffset,\n\t\t\tugen\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Ugen",
  "encodeUgenAt",
  ["self", "bus", "ugen"],
  sl.annotateFunction(function (_self, _bus, _ugen) {
    /* Primitive */
    return sc.encodeUgen(_self, sc.wrapOut(_bus, _ugen));
  }, ["self", "bus", "ugen"]),
  "{ :self :bus :ugen |\n\t\t<primitive: return sc.encodeUgen(_self, sc.wrapOut(_bus, _ugen));>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Ugen",
  "kr",
  ["self", "defaultValue"],
  sl.annotateFunction(function (_self, _defaultValue) {
    /* Statements */
    return _namedControl_2(_self, _defaultValue);
  }, ["self", "defaultValue"]),
  "{ :self :defaultValue |\n\t\tself.namedControl(defaultValue)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Ugen",
  "namedControl",
  ["self", "defaultValue"],
  sl.annotateFunction(function (_self, _defaultValue) {
    /* Primitive */
    return sc.localControlInput(_self, -1, _defaultValue);
  }, ["self", "defaultValue"]),
  "{ :self :defaultValue |\n\t\t<primitive: return sc.localControlInput(_self, -1, _defaultValue);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ugen",
  "busOffset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _size_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return _preference_3(
              _system,
              "ScSynth/Outputs/Stereo/BusOffset",
              0n,
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          _mainOutputs_1(_scSynth_1(_system)),
          sl.annotateFunction(function () {
            /* Statements */
            return _preference_3(_system, "ScSynth/Outputs/Main/BusOffset", 0n);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t/* ['busOffset', self.size].printLine; */\n\t\tself.size.caseOf(\n\t\t\t[\n\t\t\t\t2 -> {\n\t\t\t\t\tsystem.preference('ScSynth/Outputs/Stereo/BusOffset', 0)\n\t\t\t\t},\n\t\t\t\tsystem.scSynth.mainOutputs -> {\n\t\t\t\t\tsystem.preference('ScSynth/Outputs/Main/BusOffset', 0)\n\t\t\t\t}\n\t\t\t]\n\t\t) {\n\t\t\t0\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "Ugen",
  "busOffset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _preference_3(_system, "ScSynth/Outputs/Mono/BusOffset", 0n);
  }, ["self"]),
  "{ :self |\n\t\tsystem.preference('ScSynth/Outputs/Mono/BusOffset', 0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "Ugen",
  "printUgenGraph",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.printSyndefOfAt(_self, _self.busOffset);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return sc.printSyndefOfAt(_self, _self.busOffset);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ugen",
  "printUgenGraph",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.printSyndefOfAt(_self, _self.busOffset);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return sc.printSyndefOfAt(_self, _self.busOffset);>\n\t}",
);
