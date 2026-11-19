sl.addType(
  true,
  "Float64Array",
  "Float64Array",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Sequence",
  ],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Float64Array",
);

sl.copyTraitMethodsToType(
  "@New",
  "Float64Array",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Float64Array",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Float64Array",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Float64Array",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Float64Array",
);

sl.copyTraitMethodsToType(
  "@Do",
  "Float64Array",
);

sl.copyTraitMethodsToType(
  "@At",
  "Float64Array",
);

sl.copyTraitMethodsToType(
  "@Indices",
  "Float64Array",
);

sl.copyTraitMethodsToType(
  "@Put",
  "Float64Array",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "Float64Array",
);

sl.copyTraitMethodsToType(
  "@Sequence",
  "Float64Array",
);

sl.addMethodToExistingType(
  "Float64Array",
  "Float64Array",
  "encode",
  ["self", "littleEndian"],
  sl.annotateFunction(function (_self, _littleEndian) {
    /* Primitive */
    return sc.encodeFloat64Array(_self, _littleEndian);
  }, ["self", "littleEndian"]),
  "{ :self :littleEndian |\n\t\t<primitive:\n\t\treturn sc.encodeFloat64Array(_self, _littleEndian);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float64Array",
  "Float64Array",
  "putInPlace",
  ["self", "index", "anObject"],
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Statements */
    return _putFloatInPlace_3(_self, _index, _anObject);
  }, ["self", "index", "anObject"]),
  "{ :self :index :anObject |\n\t\tself.putFloat!(index, anObject)\n\t}",
);

sl.addMethodToExistingType(
  "Float64Array",
  "Float64Array",
  "shallowCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float64Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Float64Array(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float64Array",
  "Float64Array",
  "species",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _zeroFloat64Array_1;
  }, ["unused"]),
  "{ :unused |\n\t\tzeroFloat64Array/1\n\t}",
);

sl.addMethodToExistingType(
  "Float64Array",
  "Float64Array",
  "storageType",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "Float64";
  }, ["unused"]),
  "{ :unused |\n\t\t'Float64'\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Float64Array",
  "Float64Array",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Primitive */
    return new Float64Array(Number(_n)).fill(Number(_x));
  }, ["n", "x"]),
  "{ :n :x |\n\t\t<primitive:\n\t\treturn new Float64Array(Number(_n)).fill(Number(_x));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Float64Array",
  "Float64Array",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Primitive */
    return new Float64Array(Number(_n)).fill(Number(_x));
  }, ["n", "x"]),
  "{ :n :x |\n\t\t<primitive:\n\t\treturn new Float64Array(Number(_n)).fill(Number(_x));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Float64Array",
  "constantFloat64Array",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Primitive */
    return new Float64Array(Number(_n)).fill(Number(_x));
  }, ["n", "x"]),
  "{ :n :x |\n\t\t<primitive:\n\t\treturn new Float64Array(Number(_n)).fill(Number(_x));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Float64Array",
  "constantFloat64Array",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Primitive */
    return new Float64Array(Number(_n)).fill(Number(_x));
  }, ["n", "x"]),
  "{ :n :x |\n\t\t<primitive:\n\t\treturn new Float64Array(Number(_n)).fill(Number(_x));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Float64Array",
  "zeroFloat64Array",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _Float64Array_2(_n, 0.0);
  }, ["n"]),
  "{ :n |\n\t\tFloat64Array(n, 0.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Float64Array",
  "zeroFloat64Array",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _Float64Array_2(_n, 0.0);
  }, ["n"]),
  "{ :n |\n\t\tFloat64Array(n, 0.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Float64Array",
  "Float64Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_aList) {
        /* Statements */
        let _floatList = _Float_1(_aList);
        _ifFalse_2(
          _isFloatVector_1(_floatList),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Float64Array: invalid input");
          }, []),
        );
        return _uncheckedFloat64Array_1(_floatList);
      }, ["aList"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :aList |\n\t\t\tlet floatList = Float(aList);\n\t\t\tfloatList.isFloatVector.ifFalse {\n\t\t\t\tself.error('Float64Array: invalid input')\n\t\t\t};\n\t\t\tfloatList.uncheckedFloat64Array\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Float64Array",
  "listToFloat64Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_aList) {
        /* Statements */
        let _floatList = _Float_1(_aList);
        _ifFalse_2(
          _isFloatVector_1(_floatList),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Float64Array: invalid input");
          }, []),
        );
        return _uncheckedFloat64Array_1(_floatList);
      }, ["aList"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :aList |\n\t\t\tlet floatList = Float(aList);\n\t\t\tfloatList.isFloatVector.ifFalse {\n\t\t\t\tself.error('Float64Array: invalid input')\n\t\t\t};\n\t\t\tfloatList.uncheckedFloat64Array\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Float64Array",
  "uncheckedFloat64Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float64Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Float64Array(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Float64Array",
  "Float64Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedFloat64Array_1(_List_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tuncheckedFloat64Array(\n\t\t\tList(self)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Float64Array",
  "rangeToFloat64Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedFloat64Array_1(_List_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tuncheckedFloat64Array(\n\t\t\tList(self)\n\t\t)\n\t}",
);
