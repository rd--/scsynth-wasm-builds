sl.addType(
  false,
  "Simplex",
  "Simplex",
  ["@Object", "@Equal"],
  ["coordinates"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Simplex",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Simplex",
);

sl.addMethodToExistingType(
  "Simplex",
  "Simplex",
  "content",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cayleyMengerDeterminant_1(_coordinates_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.coordinates.cayleyMengerDeterminant\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Simplex",
  "Simplex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newSimplex_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewSimplex().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Simplex",
  "kuhnTriangulation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _basisVector_2 = sl.annotateFunction(function (_n, _m) {
      /* Statements */
      return _collect_2(
        _listRange_2(1n, _n),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _boole_1(_equalsSign_2(_each, _m));
        }, ["each"]),
      );
    }, ["n", "m"]);
    sl.splArityCheck(_basisVector_2, 2, "Initializer: _basisVector_2");
    let _simplexVector_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      let _k = _size_1(_p);
      return _prefixSum_1(
        _catenate_1([
          [_List_2(_k, 0n)],
          _collect_2(
            _p,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _basisVector_2(_k, _each);
            }, ["each"]),
          ),
        ]),
      );
    }, ["p"]);
    sl.splArityCheck(_simplexVector_1, 1, "Initializer: _simplexVector_1");
    return _collect_2(
      _permutations_1(_listRange_2(1n, _self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _simplexVector_1(_each);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet basisVector = { :n :m |\n\t\t\t[1L .. n].collect { :each |\n\t\t\t\t(each = m).boole\n\t\t\t}\n\t\t};\n\t\tlet simplexVector = { :p |\n\t\t\tlet k = p.size;\n\t\t\t[\n\t\t\t\t[List(k, 0L)],\n\t\t\t\tp.collect { :each |\n\t\t\t\t\tbasisVector(k, each)\n\t\t\t\t}\n\t\t\t].catenate.prefixSum\n\t\t};\n\t\t[1L .. self].permutations.collect { :each |\n\t\t\teach.simplexVector\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Simplex",
  "kuhnTriangulation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _basisVector_2 = sl.annotateFunction(function (_n, _m) {
      /* Statements */
      return _collect_2(
        _listRange_2(1n, _n),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _boole_1(_equalsSign_2(_each, _m));
        }, ["each"]),
      );
    }, ["n", "m"]);
    sl.splArityCheck(_basisVector_2, 2, "Initializer: _basisVector_2");
    let _simplexVector_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      let _k = _size_1(_p);
      return _prefixSum_1(
        _catenate_1([
          [_List_2(_k, 0n)],
          _collect_2(
            _p,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _basisVector_2(_k, _each);
            }, ["each"]),
          ),
        ]),
      );
    }, ["p"]);
    sl.splArityCheck(_simplexVector_1, 1, "Initializer: _simplexVector_1");
    return _collect_2(
      _permutations_1(_listRange_2(1n, _self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _simplexVector_1(_each);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet basisVector = { :n :m |\n\t\t\t[1L .. n].collect { :each |\n\t\t\t\t(each = m).boole\n\t\t\t}\n\t\t};\n\t\tlet simplexVector = { :p |\n\t\t\tlet k = p.size;\n\t\t\t[\n\t\t\t\t[List(k, 0L)],\n\t\t\t\tp.collect { :each |\n\t\t\t\t\tbasisVector(k, each)\n\t\t\t\t}\n\t\t\t].catenate.prefixSum\n\t\t};\n\t\t[1L .. self].permutations.collect { :each |\n\t\t\teach.simplexVector\n\t\t}\n\t}",
);
