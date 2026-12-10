_declareType_6(
  "GeometricBrownianMotionProcess",
  false,
  "GeometricBrownianMotionProcess",
  ["@Object"],
  ["mu", "sigma", "x0"],
  "Float",
);
_declareMethodList_3(
  ["GeometricBrownianMotionProcess"],
  "GeometricBrownianMotionProcess",
  [[
    ["randomFunction"],
    ["self", "r", "t", "n"],
    "eyA6c2VsZiA6ciA6dCA6biB8CgkJbGV0IGEgPSB7IDp5IHwgc2VsZi5tdSAqIHkgfTsKCQlsZXQgYiA9IHsgOnkgfCBzZWxmLnNpZ21hICogeSB9OwoJCWxldCBjID0geyA6eSB8IChzZWxmLnNpZ21hLnNxdWFyZSAvIDIpICogeSB9OwoJCVRlbXBvcmFsRGF0YSgKCQkJewoJCQkJci5taWxzdGVpbk1ldGhvZChhLzEsIGIvMSwgYy8xLCB0LCBzZWxmLngwKS50cmFuc3Bvc2UKCQkJfSAhIG4KCQkpCgl9",
    sl.annotateFunction(function (_self, _r, _t, _n) {
      /* Statements */
      let _a_1 = sl.annotateFunction(function (_y) {
        /* Statements */
        return _asterisk_2(_mu_1(_self), _y);
      }, ["y"]);
      sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
      let _b_1 = sl.annotateFunction(function (_y) {
        /* Statements */
        return _asterisk_2(_sigma_1(_self), _y);
      }, ["y"]);
      sl.splArityCheck(_b_1, 1, "Initializer: _b_1");
      let _c_1 = sl.annotateFunction(function (_y) {
        /* Statements */
        return _asterisk_2(_solidus_2(_square_1(_sigma_1(_self)), 2n), _y);
      }, ["y"]);
      sl.splArityCheck(_c_1, 1, "Initializer: _c_1");
      return _TemporalData_1(
        _exclamationMark_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _transpose_1(
              _milsteinMethod_6(_r, _a_1, _b_1, _c_1, _t, _x0_1(_self)),
            );
          }, []),
          _n,
        ),
      );
    }, ["self", "r", "t", "n"]),
  ]],
);
_declareMethodList_3(["Float"], "GeometricBrownianMotionProcess", [[
  ["GeometricBrownianMotionProcess"],
  ["mu", "sigma", "x0"],
  "eyA6bXUgOnNpZ21hIDp4MCB8CgkJdW5jaGVja2VkR2VvbWV0cmljQnJvd25pYW5Nb3Rpb25Qcm9jZXNzKG11LCBzaWdtYSwgeDApCgl9",
  sl.annotateFunction(function (_mu, _sigma, _x0) {
    /* Statements */
    return _uncheckedGeometricBrownianMotionProcess_3(_mu, _sigma, _x0);
  }, ["mu", "sigma", "x0"]),
]]);
