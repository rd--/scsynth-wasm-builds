sl.addType(
  true,
  "Float32Array",
  "Float32Array",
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
  "Float32Array",
);

sl.copyTraitMethodsToType(
  "@New",
  "Float32Array",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Float32Array",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Float32Array",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Float32Array",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Float32Array",
);

sl.copyTraitMethodsToType(
  "@Do",
  "Float32Array",
);

sl.copyTraitMethodsToType(
  "@At",
  "Float32Array",
);

sl.copyTraitMethodsToType(
  "@Indices",
  "Float32Array",
);

sl.copyTraitMethodsToType(
  "@Put",
  "Float32Array",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "Float32Array",
);

sl.copyTraitMethodsToType(
  "@Sequence",
  "Float32Array",
);

sl.addMethodToExistingType(
  "Float32Array",
  "Float32Array",
  "buffer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.buffer;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.buffer;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float32Array",
  "Float32Array",
  "encode",
  ["self", "littleEndian"],
  sl.annotateFunction(function (_self, _littleEndian) {
    /* Primitive */
    return sc.encodeFloat32Array(_self, _littleEndian);
  }, ["self", "littleEndian"]),
  "{ :self :littleEndian |\n\t\t<primitive:\n\t\treturn sc.encodeFloat32Array(_self, _littleEndian);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float32Array",
  "Float32Array",
  "putInPlace",
  ["self", "index", "anObject"],
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Statements */
    return _putFloatInPlace_3(_self, _index, _anObject);
  }, ["self", "index", "anObject"]),
  "{ :self :index :anObject |\n\t\tself.putFloat!(index, anObject)\n\t}",
);

sl.addMethodToExistingType(
  "Float32Array",
  "Float32Array",
  "shallowCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float32Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Float32Array(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float32Array",
  "Float32Array",
  "species",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _zeroFloat32Array_1;
  }, ["unused"]),
  "{ :unused |\n\t\tzeroFloat32Array/1\n\t}",
);

sl.addMethodToExistingType(
  "Float32Array",
  "Float32Array",
  "storageType",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "Float32";
  }, ["unused"]),
  "{ :unused |\n\t\t'Float32'\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Float32Array",
  "Float32Array",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Primitive */
    return new Float32Array(
      sl.toFloat(_n),
    ).fill(
      sl.toFloat(_x),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\t<primitive:\n\t\treturn new Float32Array(\n\t\t\tsl.toFloat(_n)\n\t\t).fill(\n\t\t\tsl.toFloat(_x)\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Float32Array",
  "Float32Array",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Primitive */
    return new Float32Array(
      sl.toFloat(_n),
    ).fill(
      sl.toFloat(_x),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\t<primitive:\n\t\treturn new Float32Array(\n\t\t\tsl.toFloat(_n)\n\t\t).fill(\n\t\t\tsl.toFloat(_x)\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Float32Array",
  "constantFloat64Array",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Primitive */
    return new Float32Array(
      sl.toFloat(_n),
    ).fill(
      sl.toFloat(_x),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\t<primitive:\n\t\treturn new Float32Array(\n\t\t\tsl.toFloat(_n)\n\t\t).fill(\n\t\t\tsl.toFloat(_x)\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Float32Array",
  "constantFloat64Array",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Primitive */
    return new Float32Array(
      sl.toFloat(_n),
    ).fill(
      sl.toFloat(_x),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\t<primitive:\n\t\treturn new Float32Array(\n\t\t\tsl.toFloat(_n)\n\t\t).fill(\n\t\t\tsl.toFloat(_x)\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Float32Array",
  "zeroFloat32Array",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _Float32Array_2(_n, 0.0);
  }, ["n"]),
  "{ :n |\n\t\tFloat32Array(n, 0.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Float32Array",
  "zeroFloat32Array",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _Float32Array_2(_n, 0.0);
  }, ["n"]),
  "{ :n |\n\t\tFloat32Array(n, 0.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ArrayBuffer",
  "Float32Array",
  "arrayBufferToFloat32Array",
  ["self", "byteOffset", "size"],
  sl.annotateFunction(function (_self, _byteOffset, _size) {
    /* Primitive */
    return new Float32Array(
      _self,
      sl.toFloat(_byteOffset),
      sl.toFloat(_size),
    );
  }, ["self", "byteOffset", "size"]),
  "{ :self :byteOffset :size |\n\t\t<primitive:\n\t\treturn new Float32Array(\n\t\t\t_self,\n\t\t\tsl.toFloat(_byteOffset),\n\t\t\tsl.toFloat(_size)\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Float32Array",
  "Float32Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_aList) {
        /* Statements */
        let _floatList = _Float_1(_aList);
        return _if_3(
          _isFloatVector_1(_floatList),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedFloat32Array_1(_floatList);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "List>>Float32Array");
          }, []),
        );
      }, ["aList"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :aList |\n\t\t\tlet floatList = Float(aList);\n\t\t\tfloatList.isFloatVector.if {\n\t\t\t\tfloatList.uncheckedFloat32Array\n\t\t\t} {\n\t\t\t\tself.error('List>>Float32Array')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Float32Array",
  "listToFloat32Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_aList) {
        /* Statements */
        let _floatList = _Float_1(_aList);
        return _if_3(
          _isFloatVector_1(_floatList),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedFloat32Array_1(_floatList);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "List>>Float32Array");
          }, []),
        );
      }, ["aList"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :aList |\n\t\t\tlet floatList = Float(aList);\n\t\t\tfloatList.isFloatVector.if {\n\t\t\t\tfloatList.uncheckedFloat32Array\n\t\t\t} {\n\t\t\t\tself.error('List>>Float32Array')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Float32Array",
  "uncheckedFloat32Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float32Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Float32Array(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Float32Array",
  "Float32Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Float32Array_1(_List_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat32Array(self.List)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Float32Array",
  "rangeToFloat32Array",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Float32Array_1(_List_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat32Array(self.List)\n\t}",
);
