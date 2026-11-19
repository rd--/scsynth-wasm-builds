sl.addType(
  true,
  "Trait",
  "Trait",
  ["@Object", "@Equal"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Trait",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Trait",
);

sl.addMethodToExistingType(
  "Trait",
  "Trait",
  "addMethodsTo",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _do_2(
      _values_1(_methodDictionary_1(_trait)),
      sl.annotateFunction(function (_method) {
        /* Statements */
        return _addInPlace_2(_aCollection, _method);
      }, ["method"]),
    );
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\ttrait.methodDictionary.values.do { :method |\n\t\t\taCollection.add!(method)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Trait",
  "Trait",
  "methodDictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.methodDictionary;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.methodDictionary;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Trait",
  "Trait",
  "methodList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _values_1(_methodDictionary_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.methodDictionary.values\n\t}",
);

sl.addMethodToExistingType(
  "Trait",
  "Trait",
  "name",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.name;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Trait",
  "Trait",
  "packageName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.packageName;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.packageName;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Trait",
  "Trait",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _name_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.name\n\t}",
);

sl.addMethodToExistingType(
  "Trait",
  "Trait",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["methodDictionary", "name", "packageName"];
  }, ["self"]),
  "{ :self |\n\t\t['methodDictionary', 'name', 'packageName']\n\t}",
);

sl.addMethodToExistingType(
  "Trait",
  "Trait",
  "unqualifiedName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allButFirst_1(_name_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.name.allButFirst\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Trait",
  "isTraitName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_at_2(_self, 1n), "@");
  }, ["self"]),
  "{ :self |\n\t\tself[1] = '@'\n\t}",
);
