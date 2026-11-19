sl.addType(
  true,
  "CacheStorage",
  "CacheStorage",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "CacheStorage",
);

sl.addMethodToExistingType(
  "CacheStorage",
  "CacheStorage",
  "atIfAbsent",
  ["self", "key", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _key, _ifAbsent_0",
    ); /* Statements */
    return _then_2(
      _includesKey_2(_self, _key),
      sl.annotateFunction(function (_answer) {
        /* Statements */
        return _if_3(
          _answer,
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedOpen_2(_self, _key);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifAbsent_0();
          }, []),
        );
      }, ["answer"]),
    );
  }, ["self", "key", "ifAbsent/0"]),
  "{ :self :key :ifAbsent/0 |\n\t\tself.includesKey(key).then { :answer |\n\t\t\tanswer.if {\n\t\t\t\tself.uncheckedOpen(key)\n\t\t\t} {\n\t\t\t\tifAbsent()\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "CacheStorage",
  "CacheStorage",
  "atIfPresent",
  ["self", "key", "ifPresent/1"],
  sl.annotateFunction(function (_self, _key, _ifPresent_1) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Block definition: _self, _key, _ifPresent_1",
    ); /* Statements */
    let _validKey = _validateKey_2(_self, _key);
    return _then_2(
      _uncheckedOpen_2(_self, _key),
      sl.annotateFunction(function (_cache) {
        /* Statements */
        return _ifPresent_1(_cache);
      }, ["cache"]),
    );
  }, ["self", "key", "ifPresent/1"]),
  "{ :self :key :ifPresent/1 |\n\t\tlet validKey = self.validateKey(key);\n\t\tself.uncheckedOpen(key).then { :cache |\n\t\t\tifPresent(cache)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "CacheStorage",
  "CacheStorage",
  "includesKey",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    let _validKey = _validateKey_2(_self, _key);
    return _uncheckedHas_2(_self, _validKey);
  }, ["self", "key"]),
  "{ :self :key |\n\t\tlet validKey = self.validateKey(key);\n\t\tself.uncheckedHas(validKey)\n\t}",
);

sl.addMethodToExistingType(
  "CacheStorage",
  "CacheStorage",
  "removeKeyIfAbsentInPlace",
  ["self", "key", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _key, _ifAbsent_0",
    ); /* Statements */
    return _then_2(
      _includesKey_2(_self, _key),
      sl.annotateFunction(function (_answer) {
        /* Statements */
        return _if_3(
          _answer,
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedDelete_2(_self, _key);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifAbsent_0();
          }, []),
        );
      }, ["answer"]),
    );
  }, ["self", "key", "ifAbsent/0"]),
  "{ :self :key :ifAbsent/0 |\n\t\tself.includesKey(key).then { :answer |\n\t\t\tanswer.if {\n\t\t\t\tself.uncheckedDelete(key)\n\t\t\t} {\n\t\t\t\tifAbsent()\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "CacheStorage",
  "CacheStorage",
  "uncheckedDelete",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.delete(_key);
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive:\n\t\treturn _self.delete(_key);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "CacheStorage",
  "CacheStorage",
  "uncheckedHas",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.has(_key);
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive:\n\t\treturn _self.has(_key);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "CacheStorage",
  "CacheStorage",
  "uncheckedOpen",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.open(_key);
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive:\n\t\treturn _self.open(_key);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "CacheStorage",
  "CacheStorage",
  "validateKey",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _if_3(
      _isString_1(_key),
      sl.annotateFunction(function () {
        /* Statements */
        return _key;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "CacheStorage>>validateKey: key not String");
      }, []),
    );
  }, ["self", "key"]),
  "{ :self :key |\n\t\tkey.isString.if {\n\t\t\tkey\n\t\t} {\n\t\t\tself.error('CacheStorage>>validateKey: key not String')\n\t\t}\n\t}",
);
