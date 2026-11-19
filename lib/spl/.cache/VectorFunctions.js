sl.extendTypeOrTraitWithMethod(
  "List",
  "VectorFunctions",
  "cross",
  ["u"],
  sl.annotateFunction(function (_u) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_u, 2n);
    let _x = _at_2(__SplVar1, 1n);
    let _y = _at_2(__SplVar1, 2n);
    return [_hyphenMinus_1(_y), _x];
  }, ["u"]),
  "{ :u |\n\t\tlet [x, y] = u;\n\t\t[y.-, x]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "VectorFunctions",
  "cross",
  ["u", "v"],
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _k = _size_1(_u);
    return _if_3(
      _equalsSign_2(_k, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_u, 2n);
        let _ux = _at_2(__SplVar2, 1n);
        let _uy = _at_2(__SplVar2, 2n);
        let __SplVar3 = _assertIsOfSize_2(_v, 2n);
        let _vx = _at_2(__SplVar3, 1n);
        let _vy = _at_2(__SplVar3, 2n);
        return _hyphenMinus_2(_asterisk_2(_ux, _vy), _asterisk_2(_uy, _vx));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar4 = _assertIsOfSize_2(_u, 3n);
        let _ux = _at_2(__SplVar4, 1n);
        let _uy = _at_2(__SplVar4, 2n);
        let _uz = _at_2(__SplVar4, 3n);
        let __SplVar5 = _assertIsOfSize_2(_v, 3n);
        let _vx = _at_2(__SplVar5, 1n);
        let _vy = _at_2(__SplVar5, 2n);
        let _vz = _at_2(__SplVar5, 3n);
        return [
          _hyphenMinus_2(_asterisk_2(_uy, _vz), _asterisk_2(_uz, _vy)),
          _hyphenMinus_2(_asterisk_2(_uz, _vx), _asterisk_2(_ux, _vz)),
          _hyphenMinus_2(_asterisk_2(_ux, _vy), _asterisk_2(_uy, _vx)),
        ];
      }, []),
    );
  }, ["u", "v"]),
  "{ :u :v |\n\t\tlet k = u.size;\n\t\t(k = 2).if {\n\t\t\tlet [ux, uy] = u;\n\t\t\tlet [vx, vy] = v;\n\t\t\t(ux * vy) - (uy * vx)\n\t\t} {\n\t\t\tlet [ux, uy, uz] = u;\n\t\t\tlet [vx, vy, vz] = v;\n\t\t\t[\n\t\t\t\t(uy * vz) - (uz * vy),\n\t\t\t\t(uz * vx) - (ux * vz),\n\t\t\t\t(ux * vy) - (uy * vx)\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "VectorFunctions",
  "crossedMultiply",
  ["self", "aList"],
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _withCollectCrossed_3(_self, _aList, _asterisk_2);
  }, ["self", "aList"]),
  "{ :self :aList |\n\t\tself.withCollectCrossed(aList, *)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "VectorFunctions",
  "scalarTripleProduct",
  ["a", "b", "c"],
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _dot_2(_a, _cross_2(_b, _c));
  }, ["a", "b", "c"]),
  "{ :a :b :c |\n\t\ta.dot(b.cross(c))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "VectorFunctions",
  "vectorTripleProduct",
  ["a", "b", "c"],
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _cross_2(_a, _cross_2(_b, _c));
  }, ["a", "b", "c"]),
  "{ :a :b :c |\n\t\ta.cross(b.cross(c))\n\t}",
);
