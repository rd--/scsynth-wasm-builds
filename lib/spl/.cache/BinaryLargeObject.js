/*  Requires: Object  */

sl.addTrait("@BinaryLargeObject", "BinaryLargeObject");

sl.addMethodToExistingTrait(
  "@BinaryLargeObject",
  "BinaryLargeObject",
  "arrayBuffer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.arrayBuffer();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.arrayBuffer();\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@BinaryLargeObject",
  "BinaryLargeObject",
  "isBinaryLargeObject",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingTrait(
  "@BinaryLargeObject",
  "BinaryLargeObject",
  "isEmpty",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_size_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.size = 0\n\t}",
);

sl.addMethodToExistingTrait(
  "@BinaryLargeObject",
  "BinaryLargeObject",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.size);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.toInteger(_self.size);\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@BinaryLargeObject",
  "BinaryLargeObject",
  "slice",
  ["self", "start", "end", "contentType"],
  sl.annotateFunction(function (_self, _start, _end, _contentType) {
    /* Primitive */
    return _self.slice(
      sl.toFloat(_start),
      sl.toFloat(_end),
      _contentType,
    );
  }, ["self", "start", "end", "contentType"]),
  "{ :self :start :end :contentType |\n\t\t<primitive:\n\t\treturn _self.slice(\n\t\t\tsl.toFloat(_start),\n\t\t\tsl.toFloat(_end),\n\t\t\t_contentType\n\t\t);\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@BinaryLargeObject",
  "BinaryLargeObject",
  "text",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.text();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.text();\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@BinaryLargeObject",
  "BinaryLargeObject",
  "type",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.type;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.type;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "BinaryLargeObject",
  "isBinaryLargeObject",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
  "{ :unused |\n\t\tfalse\n\t}",
);

sl.addType(
  true,
  "BinaryLargeObject",
  "BinaryLargeObject",
  ["@Object", "@Equal", "@BinaryLargeObject"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "BinaryLargeObject",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "BinaryLargeObject",
);

sl.copyTraitMethodsToType(
  "@BinaryLargeObject",
  "BinaryLargeObject",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BinaryLargeObject",
  "BinaryLargeObject",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Primitive */
    return new Blob(_self, _options);
  }, ["self", "options"]),
  "{ :self :options |\n\t\t<primitive:\n\t\treturn new Blob(_self, _options);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "BinaryLargeObject",
  "BinaryLargeObject",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _BinaryLargeObject_2([_self], _options);
  }, ["self", "options"]),
  "{ :self :options |\n\t\tBinaryLargeObject([self], options)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "BinaryLargeObject",
  "BinaryLargeObject",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _BinaryLargeObject_2([_self], _options);
  }, ["self", "options"]),
  "{ :self :options |\n\t\tBinaryLargeObject([self], options)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "BinaryLargeObject",
  "BinaryLargeObject",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _BinaryLargeObject_2([_self], _Record_0());
  }, ["self"]),
  "{ :self |\n\t\tBinaryLargeObject([self], Record())\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "BinaryLargeObject",
  "BinaryLargeObject",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _BinaryLargeObject_2([_self], _Record_0());
  }, ["self"]),
  "{ :self |\n\t\tBinaryLargeObject([self], Record())\n\t}",
);
