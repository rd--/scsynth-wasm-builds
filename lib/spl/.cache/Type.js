sl.addType(
  true,
  "Type",
  "Type",
  ["@Object", "@Equal"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Type",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Type",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "category",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _categoryOf_3(
      _categoryDictionary_1(_system),
      "type",
      _name_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tsystem.categoryDictionary.categoryOf('type', self.name)\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "constructorName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringCatenate_1(["new", _name_1(_self), "/0"]);
  }, ["self"]),
  "{ :self |\n\t\t['new', self.name, '/0'].stringCatenate\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "instanceOf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _void = _typeLookup_2(_system, "Void");
    let _method = _at_2(_methodDictionary_1(_void), _constructorName_1(_self));
    let _constructor_0 = _block_1(_method);
    sl.splArityCheck(_constructor_0, 0, "Initializer: _constructor_0");
    let _instance = _constructor_0();
    _initializeInPlace_1(_instance);
    return _instance;
  }, ["self"]),
  "{ :self |\n\t\tlet void = system.typeLookup('Void');\n\t\tlet method = void.methodDictionary[self.constructorName];\n\t\tlet constructor/0 = method.block;\n\t\tlet instance = constructor();\n\t\tinstance.initialize!;\n\t\tinstance\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "isMeta",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _endsWith_2(_name_1(_self), "^");
  }, ["self"]),
  "{ :self |\n\t\tself.name.endsWith('^')\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "methodDictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.methodDictionary;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.methodDictionary;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "methodList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _values_1(_methodDictionary_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.methodDictionary.values\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "name",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.name;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "packageName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.packageName;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.packageName;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("<%>", [_name_1(_self)]);
  }, ["self"]),
  "{ :self |\n\t\t'<%>'.format([self.name])\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      "name",
      "packageName",
      "traitNameList",
      "slotNameList",
      "methodDictionary",
    ];
  }, ["self"]),
  "{ :self |\n\t\t['name', 'packageName', 'traitNameList', 'slotNameList', 'methodDictionary']\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "slotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.slotNameArray;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.slotNameArray;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "traitList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _traitNameList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _traitLookup_2(_system, _each);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.traitNameList.collect { :each |\n\t\t\tsystem.traitLookup(each)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Type",
  "Type",
  "traitNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.traitNameArray;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.traitNameArray;\n\t\t>\n\t}",
);
