/*  Requires: ByteArray Float32Array Float64Array List  */

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "atIfAbsent",
  ["self", "index", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _index, _ifAbsent_0",
    ); /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    if (zeroIndex != -1) {
      return _self[zeroIndex];
    }
    /* Statements */
    return _ifAbsent_0();
  }, ["self", "index", "ifAbsent/0"]),
  "{ :self :index :ifAbsent/0 |\n\t\t<primitive:\n\t\tconst zeroIndex = sl.arrayCheckIndex(_self, _index);\n\t\tif(zeroIndex != -1) {\n\t\t\treturn _self[zeroIndex];\n\t\t}\n\t\t>\n\t\tifAbsent()\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "atIfAbsent",
  ["self", "index", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _index, _ifAbsent_0",
    ); /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    if (zeroIndex != -1) {
      return _self[zeroIndex];
    }
    /* Statements */
    return _ifAbsent_0();
  }, ["self", "index", "ifAbsent/0"]),
  "{ :self :index :ifAbsent/0 |\n\t\t<primitive:\n\t\tconst zeroIndex = sl.arrayCheckIndex(_self, _index);\n\t\tif(zeroIndex != -1) {\n\t\t\treturn _self[zeroIndex];\n\t\t}\n\t\t>\n\t\tifAbsent()\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "atIfAbsent",
  ["self", "index", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _index, _ifAbsent_0",
    ); /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    if (zeroIndex != -1) {
      return _self[zeroIndex];
    }
    /* Statements */
    return _ifAbsent_0();
  }, ["self", "index", "ifAbsent/0"]),
  "{ :self :index :ifAbsent/0 |\n\t\t<primitive:\n\t\tconst zeroIndex = sl.arrayCheckIndex(_self, _index);\n\t\tif(zeroIndex != -1) {\n\t\t\treturn _self[zeroIndex];\n\t\t}\n\t\t>\n\t\tifAbsent()\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "atIfAbsent",
  ["self", "index", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _index, _ifAbsent_0",
    ); /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    if (zeroIndex != -1) {
      return _self[zeroIndex];
    }
    /* Statements */
    return _ifAbsent_0();
  }, ["self", "index", "ifAbsent/0"]),
  "{ :self :index :ifAbsent/0 |\n\t\t<primitive:\n\t\tconst zeroIndex = sl.arrayCheckIndex(_self, _index);\n\t\tif(zeroIndex != -1) {\n\t\t\treturn _self[zeroIndex];\n\t\t}\n\t\t>\n\t\tifAbsent()\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "collect",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    if (_aBlock_1 instanceof Function) {
      return _self.map(
        function (element, _unusedIndex, _unusedArray) {
          return _aBlock_1(element);
        },
      );
    }
    /* Statements */
    return _error_2(_self, "@collect: not a block");
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tif(_aBlock_1 instanceof Function) {\n\t\t\treturn _self.map(\n\t\t\t\tfunction(element, _unusedIndex, _unusedArray) {\n\t\t\t\t\treturn _aBlock_1(element);\n\t\t\t\t}\n\t\t\t);\n\t\t}\n\t\t>\n\t\tself.error('@collect: not a block')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "collect",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    if (_aBlock_1 instanceof Function) {
      return _self.map(
        function (element, _unusedIndex, _unusedArray) {
          return _aBlock_1(element);
        },
      );
    }
    /* Statements */
    return _error_2(_self, "@collect: not a block");
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tif(_aBlock_1 instanceof Function) {\n\t\t\treturn _self.map(\n\t\t\t\tfunction(element, _unusedIndex, _unusedArray) {\n\t\t\t\t\treturn _aBlock_1(element);\n\t\t\t\t}\n\t\t\t);\n\t\t}\n\t\t>\n\t\tself.error('@collect: not a block')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "collect",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    if (_aBlock_1 instanceof Function) {
      return _self.map(
        function (element, _unusedIndex, _unusedArray) {
          return _aBlock_1(element);
        },
      );
    }
    /* Statements */
    return _error_2(_self, "@collect: not a block");
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tif(_aBlock_1 instanceof Function) {\n\t\t\treturn _self.map(\n\t\t\t\tfunction(element, _unusedIndex, _unusedArray) {\n\t\t\t\t\treturn _aBlock_1(element);\n\t\t\t\t}\n\t\t\t);\n\t\t}\n\t\t>\n\t\tself.error('@collect: not a block')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "collect",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    if (_aBlock_1 instanceof Function) {
      return _self.map(
        function (element, _unusedIndex, _unusedArray) {
          return _aBlock_1(element);
        },
      );
    }
    /* Statements */
    return _error_2(_self, "@collect: not a block");
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tif(_aBlock_1 instanceof Function) {\n\t\t\treturn _self.map(\n\t\t\t\tfunction(element, _unusedIndex, _unusedArray) {\n\t\t\t\t\treturn _aBlock_1(element);\n\t\t\t\t}\n\t\t\t);\n\t\t}\n\t\t>\n\t\tself.error('@collect: not a block')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "detectIfFoundIfNone",
  ["self", "aBlock/1", "whenFound/1", "whenNone/0"],
  sl.annotateFunction(function (_self, _aBlock_1, _whenFound_1, _whenNone_0) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    );
    sl.splArityCheck(
      _whenFound_1,
      1,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    );
    sl.splArityCheck(
      _whenNone_0,
      0,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    ); /* Primitive */
    const item = _self.find(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return (item !== undefined) ? _whenFound_1(item) : _whenNone_0();
  }, ["self", "aBlock/1", "whenFound/1", "whenNone/0"]),
  "{ :self :aBlock/1 :whenFound/1 :whenNone/0 |\n\t\t<primitive:\n\t\tconst item = _self.find(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn (item !== undefined) ? _whenFound_1(item) : _whenNone_0();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "detectIfFoundIfNone",
  ["self", "aBlock/1", "whenFound/1", "whenNone/0"],
  sl.annotateFunction(function (_self, _aBlock_1, _whenFound_1, _whenNone_0) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    );
    sl.splArityCheck(
      _whenFound_1,
      1,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    );
    sl.splArityCheck(
      _whenNone_0,
      0,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    ); /* Primitive */
    const item = _self.find(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return (item !== undefined) ? _whenFound_1(item) : _whenNone_0();
  }, ["self", "aBlock/1", "whenFound/1", "whenNone/0"]),
  "{ :self :aBlock/1 :whenFound/1 :whenNone/0 |\n\t\t<primitive:\n\t\tconst item = _self.find(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn (item !== undefined) ? _whenFound_1(item) : _whenNone_0();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "detectIfFoundIfNone",
  ["self", "aBlock/1", "whenFound/1", "whenNone/0"],
  sl.annotateFunction(function (_self, _aBlock_1, _whenFound_1, _whenNone_0) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    );
    sl.splArityCheck(
      _whenFound_1,
      1,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    );
    sl.splArityCheck(
      _whenNone_0,
      0,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    ); /* Primitive */
    const item = _self.find(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return (item !== undefined) ? _whenFound_1(item) : _whenNone_0();
  }, ["self", "aBlock/1", "whenFound/1", "whenNone/0"]),
  "{ :self :aBlock/1 :whenFound/1 :whenNone/0 |\n\t\t<primitive:\n\t\tconst item = _self.find(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn (item !== undefined) ? _whenFound_1(item) : _whenNone_0();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "detectIfFoundIfNone",
  ["self", "aBlock/1", "whenFound/1", "whenNone/0"],
  sl.annotateFunction(function (_self, _aBlock_1, _whenFound_1, _whenNone_0) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    );
    sl.splArityCheck(
      _whenFound_1,
      1,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    );
    sl.splArityCheck(
      _whenNone_0,
      0,
      "Block definition: _self, _aBlock_1, _whenFound_1, _whenNone_0",
    ); /* Primitive */
    const item = _self.find(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return (item !== undefined) ? _whenFound_1(item) : _whenNone_0();
  }, ["self", "aBlock/1", "whenFound/1", "whenNone/0"]),
  "{ :self :aBlock/1 :whenFound/1 :whenNone/0 |\n\t\t<primitive:\n\t\tconst item = _self.find(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn (item !== undefined) ? _whenFound_1(item) : _whenNone_0();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    _self.forEach(
      function (item, _unusedIndex, _unusedArray) {
        return _aBlock_1(item);
      },
    );
    /* Statements */
    return null;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\t_self.forEach(\n\t\t\tfunction(item, _unusedIndex, _unusedArray) {\n\t\t\t\treturn _aBlock_1(item)\n\t\t\t}\n\t\t);\n\t\t>\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    _self.forEach(
      function (item, _unusedIndex, _unusedArray) {
        return _aBlock_1(item);
      },
    );
    /* Statements */
    return null;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\t_self.forEach(\n\t\t\tfunction(item, _unusedIndex, _unusedArray) {\n\t\t\t\treturn _aBlock_1(item)\n\t\t\t}\n\t\t);\n\t\t>\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    _self.forEach(
      function (item, _unusedIndex, _unusedArray) {
        return _aBlock_1(item);
      },
    );
    /* Statements */
    return null;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\t_self.forEach(\n\t\t\tfunction(item, _unusedIndex, _unusedArray) {\n\t\t\t\treturn _aBlock_1(item)\n\t\t\t}\n\t\t);\n\t\t>\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    _self.forEach(
      function (item, _unusedIndex, _unusedArray) {
        return _aBlock_1(item);
      },
    );
    /* Statements */
    return null;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\t_self.forEach(\n\t\t\tfunction(item, _unusedIndex, _unusedArray) {\n\t\t\t\treturn _aBlock_1(item)\n\t\t\t}\n\t\t);\n\t\t>\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "findFirst",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    const index = _self.findIndex(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return sl.toInteger(index + 1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tconst index = _self.findIndex(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn sl.toInteger(index + 1);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "findFirst",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    const index = _self.findIndex(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return sl.toInteger(index + 1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tconst index = _self.findIndex(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn sl.toInteger(index + 1);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "findFirst",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    const index = _self.findIndex(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return sl.toInteger(index + 1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tconst index = _self.findIndex(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn sl.toInteger(index + 1);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "findFirst",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    const index = _self.findIndex(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return sl.toInteger(index + 1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tconst index = _self.findIndex(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn sl.toInteger(index + 1);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "findFirstElement",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    const item = _self.find(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return (item === undefined) ? null : item;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tconst item = _self.find(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn (item === undefined) ? null : item;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "findFirstElement",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    const item = _self.find(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return (item === undefined) ? null : item;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tconst item = _self.find(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn (item === undefined) ? null : item;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "findFirstElement",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    const item = _self.find(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return (item === undefined) ? null : item;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tconst item = _self.find(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn (item === undefined) ? null : item;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "findFirstElement",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    const item = _self.find(
      function (element) {
        return _aBlock_1(element);
      },
    );
    return (item === undefined) ? null : item;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tconst item = _self.find(\n\t\t\tfunction(element) {\n\t\t\t\treturn _aBlock_1(element);\n\t\t\t}\n\t\t);\n\t\treturn (item === undefined) ? null : item;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "insertAtInPlace",
  ["self", "anObject", "index"],
  sl.annotateFunction(function (_self, _anObject, _index) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isIntegerValuedNumber_1(_index),
        sl.annotateFunction(function () {
          /* Statements */
          return _isBetween_3(_index, 1n, _plusSign_2(_size_1(_self), 1n));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedInsertAtInPlace_3(_self, _anObject, _index);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "insertAt!", [_anObject, _index]);
      }, []),
    );
  }, ["self", "anObject", "index"]),
  "{ :self :anObject :index |\n\t\t(\n\t\t\tindex.isIntegerValuedNumber & {\n\t\t\t\tindex.isBetween(1, self.size + 1)\n\t\t\t}\n\t\t).if {\n\t\t\tuncheckedInsertAt!(self, anObject, index)\n\t\t} {\n\t\t\tself.error('insertAt!', [anObject, index])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "insertAtInPlace",
  ["self", "anObject", "index"],
  sl.annotateFunction(function (_self, _anObject, _index) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isIntegerValuedNumber_1(_index),
        sl.annotateFunction(function () {
          /* Statements */
          return _isBetween_3(_index, 1n, _plusSign_2(_size_1(_self), 1n));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedInsertAtInPlace_3(_self, _anObject, _index);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "insertAt!", [_anObject, _index]);
      }, []),
    );
  }, ["self", "anObject", "index"]),
  "{ :self :anObject :index |\n\t\t(\n\t\t\tindex.isIntegerValuedNumber & {\n\t\t\t\tindex.isBetween(1, self.size + 1)\n\t\t\t}\n\t\t).if {\n\t\t\tuncheckedInsertAt!(self, anObject, index)\n\t\t} {\n\t\t\tself.error('insertAt!', [anObject, index])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "insertAtInPlace",
  ["self", "anObject", "index"],
  sl.annotateFunction(function (_self, _anObject, _index) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isIntegerValuedNumber_1(_index),
        sl.annotateFunction(function () {
          /* Statements */
          return _isBetween_3(_index, 1n, _plusSign_2(_size_1(_self), 1n));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedInsertAtInPlace_3(_self, _anObject, _index);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "insertAt!", [_anObject, _index]);
      }, []),
    );
  }, ["self", "anObject", "index"]),
  "{ :self :anObject :index |\n\t\t(\n\t\t\tindex.isIntegerValuedNumber & {\n\t\t\t\tindex.isBetween(1, self.size + 1)\n\t\t\t}\n\t\t).if {\n\t\t\tuncheckedInsertAt!(self, anObject, index)\n\t\t} {\n\t\t\tself.error('insertAt!', [anObject, index])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "insertAtInPlace",
  ["self", "anObject", "index"],
  sl.annotateFunction(function (_self, _anObject, _index) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isIntegerValuedNumber_1(_index),
        sl.annotateFunction(function () {
          /* Statements */
          return _isBetween_3(_index, 1n, _plusSign_2(_size_1(_self), 1n));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedInsertAtInPlace_3(_self, _anObject, _index);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "insertAt!", [_anObject, _index]);
      }, []),
    );
  }, ["self", "anObject", "index"]),
  "{ :self :anObject :index |\n\t\t(\n\t\t\tindex.isIntegerValuedNumber & {\n\t\t\t\tindex.isBetween(1, self.size + 1)\n\t\t\t}\n\t\t).if {\n\t\t\tuncheckedInsertAt!(self, anObject, index)\n\t\t} {\n\t\t\tself.error('insertAt!', [anObject, index])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "putFloatInPlace",
  ["self", "index", "anObject"],
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    const aFloat = sl.toFloat(_anObject);
    if (zeroIndex != -1) {
      _self[zeroIndex] = aFloat;
      return _anObject;
    }
    /* Statements */
    return _errorInvalidIndex_3(_self, "putFloat!", _index);
  }, ["self", "index", "anObject"]),
  "{ :self :index :anObject |\n\t\t<primitive:\n\t\tconst zeroIndex = sl.arrayCheckIndex(_self, _index);\n\t\tconst aFloat = sl.toFloat(_anObject);\n\t\tif(zeroIndex != -1) {\n\t\t\t_self[zeroIndex] = aFloat;\n\t\t\treturn _anObject;\n\t\t}\n\t\t>\n\t\tself.errorInvalidIndex('putFloat!', index)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "putFloatInPlace",
  ["self", "index", "anObject"],
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    const aFloat = sl.toFloat(_anObject);
    if (zeroIndex != -1) {
      _self[zeroIndex] = aFloat;
      return _anObject;
    }
    /* Statements */
    return _errorInvalidIndex_3(_self, "putFloat!", _index);
  }, ["self", "index", "anObject"]),
  "{ :self :index :anObject |\n\t\t<primitive:\n\t\tconst zeroIndex = sl.arrayCheckIndex(_self, _index);\n\t\tconst aFloat = sl.toFloat(_anObject);\n\t\tif(zeroIndex != -1) {\n\t\t\t_self[zeroIndex] = aFloat;\n\t\t\treturn _anObject;\n\t\t}\n\t\t>\n\t\tself.errorInvalidIndex('putFloat!', index)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "putFloatInPlace",
  ["self", "index", "anObject"],
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    const aFloat = sl.toFloat(_anObject);
    if (zeroIndex != -1) {
      _self[zeroIndex] = aFloat;
      return _anObject;
    }
    /* Statements */
    return _errorInvalidIndex_3(_self, "putFloat!", _index);
  }, ["self", "index", "anObject"]),
  "{ :self :index :anObject |\n\t\t<primitive:\n\t\tconst zeroIndex = sl.arrayCheckIndex(_self, _index);\n\t\tconst aFloat = sl.toFloat(_anObject);\n\t\tif(zeroIndex != -1) {\n\t\t\t_self[zeroIndex] = aFloat;\n\t\t\treturn _anObject;\n\t\t}\n\t\t>\n\t\tself.errorInvalidIndex('putFloat!', index)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "putFloatInPlace",
  ["self", "index", "anObject"],
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    const aFloat = sl.toFloat(_anObject);
    if (zeroIndex != -1) {
      _self[zeroIndex] = aFloat;
      return _anObject;
    }
    /* Statements */
    return _errorInvalidIndex_3(_self, "putFloat!", _index);
  }, ["self", "index", "anObject"]),
  "{ :self :index :anObject |\n\t\t<primitive:\n\t\tconst zeroIndex = sl.arrayCheckIndex(_self, _index);\n\t\tconst aFloat = sl.toFloat(_anObject);\n\t\tif(zeroIndex != -1) {\n\t\t\t_self[zeroIndex] = aFloat;\n\t\t\treturn _anObject;\n\t\t}\n\t\t>\n\t\tself.errorInvalidIndex('putFloat!', index)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "reverseInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.reverse();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.reverse();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "reverseInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.reverse();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.reverse();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "reverseInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.reverse();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.reverse();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "reverseInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.reverse();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.reverse();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "select",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    if (_aBlock_1 instanceof Function) {
      return _self.filter(
        function (element, _unusedIndex, _unusedArray) {
          return _aBlock_1(element);
        },
      );
    }
    /* Statements */
    return _error_2(_self, "@select: not a block");
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tif(_aBlock_1 instanceof Function) {\n\t\t\treturn _self.filter(\n\t\t\t\tfunction(element, _unusedIndex, _unusedArray) {\n\t\t\t\t\treturn _aBlock_1(element);\n\t\t\t\t}\n\t\t\t);\n\t\t}\n\t\t>\n\t\tself.error('@select: not a block')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "select",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    if (_aBlock_1 instanceof Function) {
      return _self.filter(
        function (element, _unusedIndex, _unusedArray) {
          return _aBlock_1(element);
        },
      );
    }
    /* Statements */
    return _error_2(_self, "@select: not a block");
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tif(_aBlock_1 instanceof Function) {\n\t\t\treturn _self.filter(\n\t\t\t\tfunction(element, _unusedIndex, _unusedArray) {\n\t\t\t\t\treturn _aBlock_1(element);\n\t\t\t\t}\n\t\t\t);\n\t\t}\n\t\t>\n\t\tself.error('@select: not a block')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "select",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    if (_aBlock_1 instanceof Function) {
      return _self.filter(
        function (element, _unusedIndex, _unusedArray) {
          return _aBlock_1(element);
        },
      );
    }
    /* Statements */
    return _error_2(_self, "@select: not a block");
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tif(_aBlock_1 instanceof Function) {\n\t\t\treturn _self.filter(\n\t\t\t\tfunction(element, _unusedIndex, _unusedArray) {\n\t\t\t\t\treturn _aBlock_1(element);\n\t\t\t\t}\n\t\t\t);\n\t\t}\n\t\t>\n\t\tself.error('@select: not a block')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "select",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    if (_aBlock_1 instanceof Function) {
      return _self.filter(
        function (element, _unusedIndex, _unusedArray) {
          return _aBlock_1(element);
        },
      );
    }
    /* Statements */
    return _error_2(_self, "@select: not a block");
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\tif(_aBlock_1 instanceof Function) {\n\t\t\treturn _self.filter(\n\t\t\t\tfunction(element, _unusedIndex, _unusedArray) {\n\t\t\t\t\treturn _aBlock_1(element);\n\t\t\t\t}\n\t\t\t);\n\t\t}\n\t\t>\n\t\tself.error('@select: not a block')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.length);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.toInteger(_self.length);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.length);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.toInteger(_self.length);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.length);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.toInteger(_self.length);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.length);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.toInteger(_self.length);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "sort",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "sort",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "sort",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "sort",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "sortBy",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "sortBy",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "sortBy",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "sortBy",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "sortInPlace",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "sortInPlace",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "sortInPlace",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "sortInPlace",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "sortByInPlace",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "sortByInPlace",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "sortByInPlace",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "sortByInPlace",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _sortBlockToTypeCheckedCompareBlock_1(_sortBlock_2),
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\tsortBlockToTypeCheckedCompareBlock(sortBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "sortInPlace",
  ["self", "sortBlock/2", "keyBlock/1"],
  sl.annotateFunction(function (_self, _sortBlock_2, _keyBlock_1) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    );
    sl.splArityCheck(
      _keyBlock_1,
      1,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    ); /* Primitive */
    return _self.sort(
      function (p, q) {
        return _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1;
      },
    );
  }, ["self", "sortBlock/2", "keyBlock/1"]),
  "{ :self :sortBlock/2 :keyBlock/1 |\n\t\t<primitive:\n\t\treturn _self.sort(\n\t\t\tfunction(p, q) {\n\t\t\t\treturn _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1\n\t\t\t}\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "sortInPlace",
  ["self", "sortBlock/2", "keyBlock/1"],
  sl.annotateFunction(function (_self, _sortBlock_2, _keyBlock_1) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    );
    sl.splArityCheck(
      _keyBlock_1,
      1,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    ); /* Primitive */
    return _self.sort(
      function (p, q) {
        return _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1;
      },
    );
  }, ["self", "sortBlock/2", "keyBlock/1"]),
  "{ :self :sortBlock/2 :keyBlock/1 |\n\t\t<primitive:\n\t\treturn _self.sort(\n\t\t\tfunction(p, q) {\n\t\t\t\treturn _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1\n\t\t\t}\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "sortInPlace",
  ["self", "sortBlock/2", "keyBlock/1"],
  sl.annotateFunction(function (_self, _sortBlock_2, _keyBlock_1) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    );
    sl.splArityCheck(
      _keyBlock_1,
      1,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    ); /* Primitive */
    return _self.sort(
      function (p, q) {
        return _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1;
      },
    );
  }, ["self", "sortBlock/2", "keyBlock/1"]),
  "{ :self :sortBlock/2 :keyBlock/1 |\n\t\t<primitive:\n\t\treturn _self.sort(\n\t\t\tfunction(p, q) {\n\t\t\t\treturn _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1\n\t\t\t}\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "sortInPlace",
  ["self", "sortBlock/2", "keyBlock/1"],
  sl.annotateFunction(function (_self, _sortBlock_2, _keyBlock_1) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    );
    sl.splArityCheck(
      _keyBlock_1,
      1,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    ); /* Primitive */
    return _self.sort(
      function (p, q) {
        return _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1;
      },
    );
  }, ["self", "sortBlock/2", "keyBlock/1"]),
  "{ :self :sortBlock/2 :keyBlock/1 |\n\t\t<primitive:\n\t\treturn _self.sort(\n\t\t\tfunction(p, q) {\n\t\t\t\treturn _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1\n\t\t\t}\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "sortByOnInPlace",
  ["self", "sortBlock/2", "keyBlock/1"],
  sl.annotateFunction(function (_self, _sortBlock_2, _keyBlock_1) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    );
    sl.splArityCheck(
      _keyBlock_1,
      1,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    ); /* Primitive */
    return _self.sort(
      function (p, q) {
        return _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1;
      },
    );
  }, ["self", "sortBlock/2", "keyBlock/1"]),
  "{ :self :sortBlock/2 :keyBlock/1 |\n\t\t<primitive:\n\t\treturn _self.sort(\n\t\t\tfunction(p, q) {\n\t\t\t\treturn _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1\n\t\t\t}\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "sortByOnInPlace",
  ["self", "sortBlock/2", "keyBlock/1"],
  sl.annotateFunction(function (_self, _sortBlock_2, _keyBlock_1) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    );
    sl.splArityCheck(
      _keyBlock_1,
      1,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    ); /* Primitive */
    return _self.sort(
      function (p, q) {
        return _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1;
      },
    );
  }, ["self", "sortBlock/2", "keyBlock/1"]),
  "{ :self :sortBlock/2 :keyBlock/1 |\n\t\t<primitive:\n\t\treturn _self.sort(\n\t\t\tfunction(p, q) {\n\t\t\t\treturn _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1\n\t\t\t}\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "sortByOnInPlace",
  ["self", "sortBlock/2", "keyBlock/1"],
  sl.annotateFunction(function (_self, _sortBlock_2, _keyBlock_1) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    );
    sl.splArityCheck(
      _keyBlock_1,
      1,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    ); /* Primitive */
    return _self.sort(
      function (p, q) {
        return _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1;
      },
    );
  }, ["self", "sortBlock/2", "keyBlock/1"]),
  "{ :self :sortBlock/2 :keyBlock/1 |\n\t\t<primitive:\n\t\treturn _self.sort(\n\t\t\tfunction(p, q) {\n\t\t\t\treturn _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1\n\t\t\t}\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "sortByOnInPlace",
  ["self", "sortBlock/2", "keyBlock/1"],
  sl.annotateFunction(function (_self, _sortBlock_2, _keyBlock_1) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    );
    sl.splArityCheck(
      _keyBlock_1,
      1,
      "Block definition: _self, _sortBlock_2, _keyBlock_1",
    ); /* Primitive */
    return _self.sort(
      function (p, q) {
        return _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1;
      },
    );
  }, ["self", "sortBlock/2", "keyBlock/1"]),
  "{ :self :sortBlock/2 :keyBlock/1 |\n\t\t<primitive:\n\t\treturn _self.sort(\n\t\t\tfunction(p, q) {\n\t\t\t\treturn _sortBlock_2(_keyBlock_1(p), _keyBlock_1(q)) ? -1 : 1\n\t\t\t}\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "sortComparing",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _typeCheckedCompareBlock_1(_compareBlock_2),
    );
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\ttypeCheckedCompareBlock(compareBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "sortComparing",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _typeCheckedCompareBlock_1(_compareBlock_2),
    );
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\ttypeCheckedCompareBlock(compareBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "sortComparing",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _typeCheckedCompareBlock_1(_compareBlock_2),
    );
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\ttypeCheckedCompareBlock(compareBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "sortComparing",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _typeCheckedCompareBlock_1(_compareBlock_2),
    );
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\tself.uncheckedSortComparing(\n\t\t\ttypeCheckedCompareBlock(compareBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "sortComparingInPlace",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _typeCheckedCompareBlock_1(_compareBlock_2),
    );
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\ttypeCheckedCompareBlock(compareBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "sortComparingInPlace",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _typeCheckedCompareBlock_1(_compareBlock_2),
    );
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\ttypeCheckedCompareBlock(compareBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "sortComparingInPlace",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _typeCheckedCompareBlock_1(_compareBlock_2),
    );
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\ttypeCheckedCompareBlock(compareBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "sortComparingInPlace",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _typeCheckedCompareBlock_1(_compareBlock_2),
    );
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\tself.uncheckedSortComparing!(\n\t\t\ttypeCheckedCompareBlock(compareBlock/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "uncheckedAt",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self[sl.toFloat(_index) - 1];
  }, ["self", "index"]),
  "{ :self :index |\n\t\t<primitive:\n\t\treturn _self[sl.toFloat(_index) - 1];\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "uncheckedAt",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self[sl.toFloat(_index) - 1];
  }, ["self", "index"]),
  "{ :self :index |\n\t\t<primitive:\n\t\treturn _self[sl.toFloat(_index) - 1];\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "uncheckedAt",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self[sl.toFloat(_index) - 1];
  }, ["self", "index"]),
  "{ :self :index |\n\t\t<primitive:\n\t\treturn _self[sl.toFloat(_index) - 1];\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "uncheckedAt",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self[sl.toFloat(_index) - 1];
  }, ["self", "index"]),
  "{ :self :index |\n\t\t<primitive:\n\t\treturn _self[sl.toFloat(_index) - 1];\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "uncheckedInsertAtInPlace",
  ["self", "anObject", "index"],
  sl.annotateFunction(function (_self, _anObject, _index) {
    /* Primitive */
    _self.splice(sl.toFloat(_index) - 1, 0, _anObject);
    /* Statements */
    return _anObject;
  }, ["self", "anObject", "index"]),
  "{ :self :anObject :index |\n\t\t<primitive:\n\t\t_self.splice(sl.toFloat(_index) - 1, 0, _anObject);\n\t\t>\n\t\tanObject\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "uncheckedInsertAtInPlace",
  ["self", "anObject", "index"],
  sl.annotateFunction(function (_self, _anObject, _index) {
    /* Primitive */
    _self.splice(sl.toFloat(_index) - 1, 0, _anObject);
    /* Statements */
    return _anObject;
  }, ["self", "anObject", "index"]),
  "{ :self :anObject :index |\n\t\t<primitive:\n\t\t_self.splice(sl.toFloat(_index) - 1, 0, _anObject);\n\t\t>\n\t\tanObject\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "uncheckedInsertAtInPlace",
  ["self", "anObject", "index"],
  sl.annotateFunction(function (_self, _anObject, _index) {
    /* Primitive */
    _self.splice(sl.toFloat(_index) - 1, 0, _anObject);
    /* Statements */
    return _anObject;
  }, ["self", "anObject", "index"]),
  "{ :self :anObject :index |\n\t\t<primitive:\n\t\t_self.splice(sl.toFloat(_index) - 1, 0, _anObject);\n\t\t>\n\t\tanObject\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "uncheckedInsertAtInPlace",
  ["self", "anObject", "index"],
  sl.annotateFunction(function (_self, _anObject, _index) {
    /* Primitive */
    _self.splice(sl.toFloat(_index) - 1, 0, _anObject);
    /* Statements */
    return _anObject;
  }, ["self", "anObject", "index"]),
  "{ :self :anObject :index |\n\t\t<primitive:\n\t\t_self.splice(sl.toFloat(_index) - 1, 0, _anObject);\n\t\t>\n\t\tanObject\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "uncheckedPutInPlace",
  ["self", "index", "value"],
  sl.annotateFunction(function (_self, _index, _value) {
    /* Primitive */
    _self[sl.toFloat(_index) - 1] = _value;
    /* Statements */
    return _value;
  }, ["self", "index", "value"]),
  "{ :self :index :value |\n\t\t<primitive:\n\t\t_self[sl.toFloat(_index) - 1] = _value;\n\t\t>\n\t\tvalue\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "uncheckedPutInPlace",
  ["self", "index", "value"],
  sl.annotateFunction(function (_self, _index, _value) {
    /* Primitive */
    _self[sl.toFloat(_index) - 1] = _value;
    /* Statements */
    return _value;
  }, ["self", "index", "value"]),
  "{ :self :index :value |\n\t\t<primitive:\n\t\t_self[sl.toFloat(_index) - 1] = _value;\n\t\t>\n\t\tvalue\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "uncheckedPutInPlace",
  ["self", "index", "value"],
  sl.annotateFunction(function (_self, _index, _value) {
    /* Primitive */
    _self[sl.toFloat(_index) - 1] = _value;
    /* Statements */
    return _value;
  }, ["self", "index", "value"]),
  "{ :self :index :value |\n\t\t<primitive:\n\t\t_self[sl.toFloat(_index) - 1] = _value;\n\t\t>\n\t\tvalue\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "uncheckedPutInPlace",
  ["self", "index", "value"],
  sl.annotateFunction(function (_self, _index, _value) {
    /* Primitive */
    _self[sl.toFloat(_index) - 1] = _value;
    /* Statements */
    return _value;
  }, ["self", "index", "value"]),
  "{ :self :index :value |\n\t\t<primitive:\n\t\t_self[sl.toFloat(_index) - 1] = _value;\n\t\t>\n\t\tvalue\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "uncheckedRemoveAt",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self.splice(sl.toFloat(_index) - 1, 1)[0];
  }, ["self", "index"]),
  "{ :self :index |\n\t\t<primitive:\n\t\treturn _self.splice(sl.toFloat(_index) - 1, 1)[0];\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "uncheckedRemoveAt",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self.splice(sl.toFloat(_index) - 1, 1)[0];
  }, ["self", "index"]),
  "{ :self :index |\n\t\t<primitive:\n\t\treturn _self.splice(sl.toFloat(_index) - 1, 1)[0];\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "uncheckedRemoveAt",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self.splice(sl.toFloat(_index) - 1, 1)[0];
  }, ["self", "index"]),
  "{ :self :index |\n\t\t<primitive:\n\t\treturn _self.splice(sl.toFloat(_index) - 1, 1)[0];\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "uncheckedRemoveAt",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self.splice(sl.toFloat(_index) - 1, 1)[0];
  }, ["self", "index"]),
  "{ :self :index |\n\t\t<primitive:\n\t\treturn _self.splice(sl.toFloat(_index) - 1, 1)[0];\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "uncheckedSortComparing",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Primitive */
    return _self.toSorted(_compareBlock_2);
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\t<primitive:\n\t\treturn _self.toSorted(_compareBlock_2);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "uncheckedSortComparing",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Primitive */
    return _self.toSorted(_compareBlock_2);
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\t<primitive:\n\t\treturn _self.toSorted(_compareBlock_2);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "uncheckedSortComparing",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Primitive */
    return _self.toSorted(_compareBlock_2);
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\t<primitive:\n\t\treturn _self.toSorted(_compareBlock_2);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "uncheckedSortComparing",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Primitive */
    return _self.toSorted(_compareBlock_2);
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\t<primitive:\n\t\treturn _self.toSorted(_compareBlock_2);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "uncheckedSortComparingInPlace",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Primitive */
    return _self.sort(_compareBlock_2);
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\t<primitive:\n\t\treturn _self.sort(_compareBlock_2);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "uncheckedSortComparingInPlace",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Primitive */
    return _self.sort(_compareBlock_2);
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\t<primitive:\n\t\treturn _self.sort(_compareBlock_2);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "uncheckedSortComparingInPlace",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Primitive */
    return _self.sort(_compareBlock_2);
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\t<primitive:\n\t\treturn _self.sort(_compareBlock_2);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PrimitiveArray",
  "uncheckedSortComparingInPlace",
  ["self", "compareBlock/2"],
  sl.annotateFunction(function (_self, _compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _self, _compareBlock_2",
    ); /* Primitive */
    return _self.sort(_compareBlock_2);
  }, ["self", "compareBlock/2"]),
  "{ :self :compareBlock/2 |\n\t\t<primitive:\n\t\treturn _self.sort(_compareBlock_2);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fillFromInPlace_2(_List_2(_size_1(_self), null), _self);
  }, ["self"]),
  "{ :self |\n\t\tList(self.size, nil).fillFrom!(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fillFromInPlace_2(_List_2(_size_1(_self), null), _self);
  }, ["self"]),
  "{ :self |\n\t\tList(self.size, nil).fillFrom!(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fillFromInPlace_2(_List_2(_size_1(_self), null), _self);
  }, ["self"]),
  "{ :self |\n\t\tList(self.size, nil).fillFrom!(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "arrayToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fillFromInPlace_2(_List_2(_size_1(_self), null), _self);
  }, ["self"]),
  "{ :self |\n\t\tList(self.size, nil).fillFrom!(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "arrayToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fillFromInPlace_2(_List_2(_size_1(_self), null), _self);
  }, ["self"]),
  "{ :self |\n\t\tList(self.size, nil).fillFrom!(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "arrayToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fillFromInPlace_2(_List_2(_size_1(_self), null), _self);
  }, ["self"]),
  "{ :self |\n\t\tList(self.size, nil).fillFrom!(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _storeString_1);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringUsing(storeString/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _storeString_1);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringUsing(storeString/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _storeString_1);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringUsing(storeString/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "PrimitiveArray",
  "storeStringUsing",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _format_2("%(%)", [
      _typeName_1(_self),
      _storeStringUsing_2(_List_1(_self), _storeString_1),
    ]);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t'%(%)'.format(\n\t\t\t[\n\t\t\t\tself.typeName,\n\t\t\t\tList(self).storeStringUsing(storeString/1)\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "PrimitiveArray",
  "storeStringUsing",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _format_2("%(%)", [
      _typeName_1(_self),
      _storeStringUsing_2(_List_1(_self), _storeString_1),
    ]);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t'%(%)'.format(\n\t\t\t[\n\t\t\t\tself.typeName,\n\t\t\t\tList(self).storeStringUsing(storeString/1)\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "PrimitiveArray",
  "storeStringUsing",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _format_2("%(%)", [
      _typeName_1(_self),
      _storeStringUsing_2(_List_1(_self), _storeString_1),
    ]);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t'%(%)'.format(\n\t\t\t[\n\t\t\t\tself.typeName,\n\t\t\t\tList(self).storeStringUsing(storeString/1)\n\t\t\t]\n\t\t)\n\t}",
);
