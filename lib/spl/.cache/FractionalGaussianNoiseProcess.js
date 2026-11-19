sl.addType(
  false,
  "FractionalGaussianNoiseProcess",
  "FractionalGaussianNoiseProcess",
  ["@Object"],
  ["mu", "sigma", "h"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "FractionalGaussianNoiseProcess",
);

sl.addMethodToExistingType(
  "FractionalGaussianNoiseProcess",
  "FractionalGaussianNoiseProcess",
  "randomFunction",
  ["self", "r", "t", "n"],
  sl.annotateFunction(function (_self, _r, _t, _n) {
    /* Statements */
    return _hoskingMethodRandomFunction_5(_r, _h_1(_self), false, _t, _n);
  }, ["self", "r", "t", "n"]),
  "{ :self :r :t :n |\n\t\tr.hoskingMethodRandomFunction(self.h, false, t, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractionalGaussianNoiseProcess",
  "FractionalGaussianNoiseProcess",
  ["h"],
  sl.annotateFunction(function (_h) {
    /* Statements */
    return _initializeSlots_4(
      _newFractionalGaussianNoiseProcess_0(),
      0n,
      1n,
      _h,
    );
  }, ["h"]),
  "{ :h |\n\t\tnewFractionalGaussianNoiseProcess().initializeSlots(0, 1, h)\n\t}",
);
