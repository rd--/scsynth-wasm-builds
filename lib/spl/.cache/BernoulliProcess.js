sl.addType(
  false,
  "BernoulliProcess",
  "BernoulliProcess",
  ["@Object"],
  ["p"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "BernoulliProcess",
);

sl.addMethodToExistingType(
  "BernoulliProcess",
  "BernoulliProcess",
  "Stream",
  ["self", "r"],
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _p = _p_1(_self);
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _boole_1(_lessThanSign_2(_nextRandomFloat_1(_r), _p));
      }, []),
      sl.annotateFunction(function () {
      }, []),
    );
  }, ["self", "r"]),
  "{ :self :r |\n\t\tlet p = self.p;\n\t\tBlockStream {\n\t\t\t(r.nextRandomFloat < p).boole\n\t\t} {\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BernoulliProcess",
  "BernoulliProcess",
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
  "BernoulliProcess",
  "BernoulliProcess",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _initializeSlots_2(_newBernoulliProcess_0(), _p);
  }, ["p"]),
  "{ :p |\n\t\tnewBernoulliProcess().initializeSlots(p)\n\t}",
);
