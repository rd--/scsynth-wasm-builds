sl.extendTypeOrTraitWithMethod(
  "Float",
  "GroupTheory",
  "finiteAbelianGroupCount",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _Integer_1(
      _product_1(_partitionsP_1(_column_2(_factorInteger_1(_n), 2n))),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.factorInteger\n\t\t.column(2)\n\t\t.partitionsP\n\t\t.product\n\t\t.Integer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "GroupTheory",
  "finiteAbelianGroupCount",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _Integer_1(
      _product_1(_partitionsP_1(_column_2(_factorInteger_1(_n), 2n))),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.factorInteger\n\t\t.column(2)\n\t\t.partitionsP\n\t\t.product\n\t\t.Integer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "GroupTheory",
  "finiteGroupCount",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _at_2(_oeisBFileData_1(_system), "A000001");
    let _k = _size_1(_a);
    return _if_3(
      _lessThanSign_2(_n, _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_a, _plusSign_2(_n, 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "finiteGroupCount");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet a = system.oeisBFileData.at('A000001');\n\t\tlet k = a.size;\n\t\t(n < k).if {\n\t\t\ta.at(n + 1)\n\t\t} {\n\t\t\tn.error('finiteGroupCount')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "GroupTheory",
  "finiteGroupCount",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _at_2(_oeisBFileData_1(_system), "A000001");
    let _k = _size_1(_a);
    return _if_3(
      _lessThanSign_2(_n, _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_a, _plusSign_2(_n, 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "finiteGroupCount");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet a = system.oeisBFileData.at('A000001');\n\t\tlet k = a.size;\n\t\t(n < k).if {\n\t\t\ta.at(n + 1)\n\t\t} {\n\t\t\tn.error('finiteGroupCount')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "GroupTheory",
  "finiteAbelianGroupCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _finiteAbelianGroupCount_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(finiteAbelianGroupCount/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "GroupTheory",
  "finiteGroupCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _finiteGroupCount_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(finiteGroupCount/1)\n\t}",
);
