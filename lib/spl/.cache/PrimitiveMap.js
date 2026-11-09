/*  Requires: Map WeakMap  */

sl.extendTypeOrTraitWithMethod(
  "Map",
  "PrimitiveMap",
  "Record",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _allSatisfy_2(_keys_1(_self), _isString_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedMapToRecord_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Record: not all keys are strings");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.keys.allSatisfy(isString/1).if {\n\t\t\tself.uncheckedMapToRecord\n\t\t} {\n\t\t\tself.error('@Record: not all keys are strings')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "WeakMap",
  "PrimitiveMap",
  "Record",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _allSatisfy_2(_keys_1(_self), _isString_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedMapToRecord_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Record: not all keys are strings");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.keys.allSatisfy(isString/1).if {\n\t\t\tself.uncheckedMapToRecord\n\t\t} {\n\t\t\tself.error('@Record: not all keys are strings')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Map",
  "PrimitiveMap",
  "atIfAbsent",
  ["self", "key", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _key, _ifAbsent_0",
    ); /* Primitive */
    if (_self.has(_key)) {
      return _self.get(_key);
    }
    return _ifAbsent_0();
  }, ["self", "key", "ifAbsent/0"]),
  "{ :self :key :ifAbsent/0 |\n\t\t<primitive:\n\t\tif(_self.has(_key)) {\n\t\t\treturn _self.get(_key);\n\t\t};\n\t\treturn _ifAbsent_0();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "WeakMap",
  "PrimitiveMap",
  "atIfAbsent",
  ["self", "key", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _key, _ifAbsent_0",
    ); /* Primitive */
    if (_self.has(_key)) {
      return _self.get(_key);
    }
    return _ifAbsent_0();
  }, ["self", "key", "ifAbsent/0"]),
  "{ :self :key :ifAbsent/0 |\n\t\t<primitive:\n\t\tif(_self.has(_key)) {\n\t\t\treturn _self.get(_key);\n\t\t};\n\t\treturn _ifAbsent_0();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Map",
  "PrimitiveMap",
  "includesKey",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.has(_key);
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive: return _self.has(_key);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "WeakMap",
  "PrimitiveMap",
  "includesKey",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.has(_key);
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive: return _self.has(_key);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Map",
  "PrimitiveMap",
  "removeKeyIfAbsentInPlace",
  ["self", "key", "aBlock/0"],
  sl.annotateFunction(function (_self, _key, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _key, _aBlock_0",
    ); /* Primitive */
    if (_self.has(_key)) {
      const removed = _self.get(_key);
      _self.delete(_key);
      return removed;
    } else {
      return _aBlock_0();
    }
  }, ["self", "key", "aBlock/0"]),
  "{ :self :key :aBlock/0 |\n\t\t<primitive:\n\t\tif(_self.has(_key)) {\n\t\t\tconst removed = _self.get(_key);\n\t\t\t_self.delete(_key);\n\t\t\treturn removed;\n\t\t} else {\n\t\t\treturn _aBlock_0();\n\t\t}\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "WeakMap",
  "PrimitiveMap",
  "removeKeyIfAbsentInPlace",
  ["self", "key", "aBlock/0"],
  sl.annotateFunction(function (_self, _key, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _key, _aBlock_0",
    ); /* Primitive */
    if (_self.has(_key)) {
      const removed = _self.get(_key);
      _self.delete(_key);
      return removed;
    } else {
      return _aBlock_0();
    }
  }, ["self", "key", "aBlock/0"]),
  "{ :self :key :aBlock/0 |\n\t\t<primitive:\n\t\tif(_self.has(_key)) {\n\t\t\tconst removed = _self.get(_key);\n\t\t\t_self.delete(_key);\n\t\t\treturn removed;\n\t\t} else {\n\t\t\treturn _aBlock_0();\n\t\t}\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Map",
  "PrimitiveMap",
  "uncheckedAt",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.get(_key);
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive: return _self.get(_key);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "WeakMap",
  "PrimitiveMap",
  "uncheckedAt",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.get(_key);
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive: return _self.get(_key);>\n\t}",
);
