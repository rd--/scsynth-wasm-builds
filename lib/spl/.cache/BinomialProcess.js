sl.addType(
  false,
  "BinomialProcess",
  "BinomialProcess",
  ["@Object"],
  ["p"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "BinomialProcess",
);

sl.addMethodToExistingType(
  "BinomialProcess",
  "BinomialProcess",
  "Stream",
  ["self", "r"],
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _p = _p_1(_self);
    let _x = 0n;
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _x = _plusSign_2(
          _x,
          _boole_1(_lessThanSign_2(_nextRandomFloat_1(_r), _p)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _x = 0n;
      }, []),
    );
  }, ["self", "r"]),
  "{ :self :r |\n\t\tlet p = self.p;\n\t\tlet x = 0;\n\t\tBlockStream {\n\t\t\tx := x + (r.nextRandomFloat < p).boole\n\t\t} {\n\t\t\tx := 0\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BinomialProcess",
  "BinomialProcess",
  "randomFunction",
  ["self", "r", "t", "n"],
  sl.annotateFunction(function (_self, _r, _t, _n) {
    /* Statements */
    return _valueSeriesRandomFunction_3(_Stream_2(_self, _r), _t, _n);
  }, ["self", "r", "t", "n"]),
  "{ :self :r :t :n |\n\t\tself.Stream(r).valueSeriesRandomFunction(t, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "BinomialProcess",
  "BinomialProcess",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _initializeSlots_2(_newBinomialProcess_0(), _p);
  }, ["p"]),
  "{ :p |\n\t\tnewBinomialProcess().initializeSlots(p)\n\t}",
);
