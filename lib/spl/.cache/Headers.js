sl.addType(
  true,
  "Headers",
  "Headers",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Headers",
);

sl.addMethodToExistingType(
  "Headers",
  "Headers",
  "Record",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const answer = {};
    _self.forEach(
      function (value, key) {
        answer[key] = value;
      },
    );
    return answer;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tconst answer = {};\n\t\t_self.forEach(\n\t\t\tfunction(value, key) {\n\t\t\t\tanswer[key] = value;\n\t\t\t}\n\t\t);\n\t\treturn answer;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Headers",
  "Headers",
  "at",
  ["self", "name"],
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.get(_name);
  }, ["self", "name"]),
  "{ :self :name |\n\t\t<primitive:\n\t\treturn _self.get(_name);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Headers",
  "Headers",
  "atIfAbsent",
  ["self", "name", "aBlock/0"],
  sl.annotateFunction(function (_self, _name, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _name, _aBlock_0",
    ); /* Statements */
    return _if_3(
      _includesKey_2(_self, _name),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_self, _name);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_0();
      }, []),
    );
  }, ["self", "name", "aBlock/0"]),
  "{ :self :name :aBlock/0 |\n\t\tself.includesKey(name).if {\n\t\t\tself[name]\n\t\t} {\n\t\t\taBlock()\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Headers",
  "Headers",
  "contentType",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsent_3(
      _self,
      "Content-Type",
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atIfAbsent('Content-Type') {\n\t\t\t''\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Headers",
  "Headers",
  "includesKey",
  ["self", "name"],
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.has(_name);
  }, ["self", "name"]),
  "{ :self :name |\n\t\t<primitive:\n\t\treturn _self.has(_name);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Headers",
  "Headers",
  "putInPlace",
  ["self", "name", "value"],
  sl.annotateFunction(function (_self, _name, _value) {
    /* Primitive */
    return _self.set(_name, _value);
  }, ["self", "name", "value"]),
  "{ :self :name :value |\n\t\t<primitive:\n\t\treturn _self.set(_name, _value);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Headers",
  "Headers",
  "removeKeyInPlace",
  ["self", "name"],
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.delete(_name);
  }, ["self", "name"]),
  "{ :self :name |\n\t\t<primitive:\n\t\treturn _self.delete(_name);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "Headers",
  "Headers",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Headers(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Headers(_self);\n\t\t>\n\t}",
);
