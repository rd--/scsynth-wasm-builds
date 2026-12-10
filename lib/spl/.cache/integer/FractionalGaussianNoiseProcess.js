_declareType_6(
  "FractionalGaussianNoiseProcess",
  false,
  "FractionalGaussianNoiseProcess",
  ["@Object"],
  ["mu", "sigma", "h"],
  "Float",
);
_declareMethodList_3(
  ["FractionalGaussianNoiseProcess"],
  "FractionalGaussianNoiseProcess",
  [[
    ["randomFunction"],
    ["self", "r", "t", "n"],
    "eyA6c2VsZiA6ciA6dCA6biB8CgkJci5ob3NraW5nTWV0aG9kUmFuZG9tRnVuY3Rpb24oc2VsZi5oLCBmYWxzZSwgdCwgbikKCX0=",
    sl.annotateFunction(function (_self, _r, _t, _n) {
      /* Statements */
      return _hoskingMethodRandomFunction_5(_r, _h_1(_self), false, _t, _n);
    }, ["self", "r", "t", "n"]),
  ]],
);
_declareMethodList_3(["Float"], "FractionalGaussianNoiseProcess", [[
  ["FractionalGaussianNoiseProcess"],
  ["h"],
  "eyA6aCB8CgkJdW5jaGVja2VkRnJhY3Rpb25hbEdhdXNzaWFuTm9pc2VQcm9jZXNzKDAuMCwgMS4wLCBoKQoJfQ==",
  sl.annotateFunction(function (_h) {
    /* Statements */
    return _uncheckedFractionalGaussianNoiseProcess_3(0.0, 1.0, _h);
  }, ["h"]),
]]);
