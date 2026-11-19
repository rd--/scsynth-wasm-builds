/*  Requires: Float  */

sl.addType(
  true,
  "ArrayBuffer",
  "ArrayBuffer",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ArrayBuffer",
);

sl.addMethodToExistingType(
  "ArrayBuffer",
  "ArrayBuffer",
  "ByteArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Uint8Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Uint8Array(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ArrayBuffer",
  "ArrayBuffer",
  "arrayBufferToByteArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Uint8Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Uint8Array(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ArrayBuffer",
  "ArrayBuffer",
  "Float32Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float32Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Float32Array(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ArrayBuffer",
  "ArrayBuffer",
  "arrayBufferToFloat32Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float32Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Float32Array(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ArrayBuffer",
  "ArrayBuffer",
  "Float64Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float64Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Float64Array(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ArrayBuffer",
  "ArrayBuffer",
  "arrayBufferToFloat64Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float64Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Float64Array(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ArrayBuffer",
  "ArrayBuffer",
  "byteSize",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.byteLength;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.byteLength;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ArrayBuffer",
  "ArrayBuffer",
  "isDetached",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.detached;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.detached;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ArrayBuffer",
  "ArrayBuffer",
  "isResizable",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.resizable;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.resizable;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ArrayBuffer",
  "ArrayBuffer",
  "maxByteSize",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.maxByteLength;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.maxByteLength;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ArrayBuffer",
  "ArrayBuffer",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shouldNotImplement_2(_self, "size: see byteSize");
  }, ["self"]),
  "{ :self |\n\t\tself.shouldNotImplement('size: see byteSize')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ArrayBuffer",
  "ArrayBuffer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new ArrayBuffer(sl.toFloat(_self));
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new ArrayBuffer(sl.toFloat(_self));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ArrayBuffer",
  "ArrayBuffer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new ArrayBuffer(sl.toFloat(_self));
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new ArrayBuffer(sl.toFloat(_self));\n\t\t>\n\t}",
);
