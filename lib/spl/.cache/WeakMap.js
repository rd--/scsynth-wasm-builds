sl.addType(
  true,
  "WeakMap",
  "WeakMap",
  ["@Object", "@At", "@Put"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "WeakMap",
);

sl.copyTraitMethodsToType(
  "@At",
  "WeakMap",
);

sl.copyTraitMethodsToType(
  "@Put",
  "WeakMap",
);

sl.addMethodToExistingType(
  "WeakMap",
  "WeakMap",
  "includesIndex",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.has(_key);
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive: return _self.has(_key);>\n\t}",
);

sl.addMethodToExistingType(
  "WeakMap",
  "WeakMap",
  "putInPlace",
  ["self", "key", "value"],
  sl.annotateFunction(function (_self, _key, _value) {
    /* Primitive */
    _self.set(_key, _value);
    /* Statements */
    return _value;
  }, ["self", "key", "value"]),
  "{ :self :key :value |\n\t\t<primitive: _self.set(_key, _value);>\n\t\tvalue\n\t}",
);

sl.addMethodToExistingType(
  "WeakMap",
  "WeakMap",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "WeakMap>>size: cannot be observed");
  }, ["self"]),
  "{ :self |\n\t\tself.error('WeakMap>>size: cannot be observed')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "WeakMap",
  "WeakMap",
  [],
  sl.annotateFunction(function () {
    /* Primitive */
    return new WeakMap();
  }, []),
  "{\n\t\t<primitive: return new WeakMap();>\n\t}",
);
