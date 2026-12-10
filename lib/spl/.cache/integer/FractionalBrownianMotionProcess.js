_declareType_6(
  "FractionalBrownianMotionProcess",
  false,
  "FractionalBrownianMotionProcess",
  ["@Object"],
  ["mu", "sigma", "h"],
  "Float",
);
_declareMethodList_3(
  ["FractionalBrownianMotionProcess"],
  "FractionalBrownianMotionProcess",
  [[
    ["randomFunction"],
    ["self", "r", "t", "n"],
    "eyA6c2VsZiA6ciA6dCA6biB8CgkJci5ob3NraW5nTWV0aG9kUmFuZG9tRnVuY3Rpb24oc2VsZi5oLCB0cnVlLCB0LCBuKQoJfQ==",
    sl.annotateFunction(function (_self, _r, _t, _n) {
      /* Statements */
      return _hoskingMethodRandomFunction_5(_r, _h_1(_self), true, _t, _n);
    }, ["self", "r", "t", "n"]),
  ]],
);
_declareMethodList_3(["Float"], "FractionalBrownianMotionProcess", [[
  ["FractionalBrownianMotionProcess"],
  ["h"],
  "eyA6aCB8CgkJdW5jaGVja2VkRnJhY3Rpb25hbEJyb3duaWFuTW90aW9uUHJvY2VzcygwLjAsIDEuMCwgaCkKCX0=",
  sl.annotateFunction(function (_h) {
    /* Statements */
    return _uncheckedFractionalBrownianMotionProcess_3(0.0, 1.0, _h);
  }, ["h"]),
]]);
_declareMethodList_3(["Float"], "FractionalBrownianMotionProcess", [[
  ["uncheckedHoskingMethod"],
  ["n", "h", "l", "cum", "snorm"],
  "eyA6biA6aCA6bCA6Y3VtIDpzbm9ybSB8CgkJPHByaW1pdGl2ZToKCQkvKiBodHRwczovL3d3dy5jb2x1bWJpYS5lZHUvfmFkMzIxNy9mYm0uaHRtbCAqLwoJCWZ1bmN0aW9uIGNvdmFyaWFuY2UoaSwgaCkgewoJCQlpZiAoaSA9PT0gMCkgewoJCQkJcmV0dXJuIDE7CgkJCX0KCQkJcmV0dXJuIChNYXRoLnBvdyhpIC0gMSwgMiAqIGgpIC0gKDIgKiBNYXRoLnBvdyhpLCAyICogaCkpICsgTWF0aC5wb3coaSArIDEsIDIgKiBoKSkgLyAyOwoJCX07CgkJY29uc3QgbiA9IF9uOwoJCWNvbnN0IGggPSBfaDsKCQljb25zdCBsID0gX2w7CgkJY29uc3QgY3VtID0gX2N1bTsKCQljb25zdCBzbm9ybSA9IF9zbm9ybTsKCQljb25zdCBtID0gTWF0aC5wb3coMiwgbik7CgkJY29uc3QgcGhpID0gbmV3IEFycmF5KG0pOwoJCWNvbnN0IHBzaSA9IG5ldyBBcnJheShtKTsKCQljb25zdCBjb3YgPSBuZXcgQXJyYXkobSk7CgkJY29uc3Qgb3V0cHV0ID0gbmV3IEFycmF5KG0pOwoJCW91dHB1dFswXSA9IHNub3JtKCk7CgkJbGV0IHYgPSAxOwoJCXBoaVswXSA9IDA7CgkJZm9yIChsZXQgaSA9IDA7IGkgPCBtOyBpKyspIHsKCQkJY292W2ldID0gY292YXJpYW5jZShpLCBoKTsKCQl9CgkJZm9yIChsZXQgaSA9IDE7IGkgPCBtOyBpKyspIHsKCQkJcGhpW2ktMV0gPSBjb3ZbaV07CgkJCWZvciAobGV0IGogPSAwOyBqIDwgaSAtIDE7IGorKykgewoJCQkJcHNpW2pdID0gcGhpW2pdOwoJCQkJcGhpW2kgLSAxXSAtPSBwc2lbal0gKiBjb3ZbaSAtIGogLSAxXTsKCQkJfQoJCQlwaGlbaSAtIDFdIC89IHY7CgkJCWZvciAobGV0IGogPSAwOyBqIDwgaSAtIDE7IGorKykgewoJCQkJcGhpW2pdID0gcHNpW2pdIC0gKHBoaVtpIC0gMV0gKiBwc2lbaSAtIGogLSAyXSk7CgkJCX0KCQkJdiAqPSAxIC0gKHBoaVtpIC0gMV0gKiBwaGlbaSAtIDFdKTsKCQkJb3V0cHV0W2ldID0gMDsKCQkJZm9yIChsZXQgaiA9IDA7IGogPCBpOyBqKyspIHsKCQkJCW91dHB1dFtpXSArPSBwaGlbal0gKiBvdXRwdXRbaSAtIGogLSAxXTsKCQkJfQoJCQlvdXRwdXRbaV0gKz0gTWF0aC5zcXJ0KHYpICogc25vcm0oKTsKCQl9CgkJY29uc3Qgc2NhbGluZyA9IE1hdGgucG93KGwgLyBtLCBoKTsKCQlmb3IobGV0IGkgPSAwOyBpIDwgbTsgaSsrKSB7CgkJCW91dHB1dFtpXSA9IHNjYWxpbmcgKiBvdXRwdXRbaV07CgkJCWlmIChjdW0gPT09IDEgJiYgaSA+IDApIHsKCQkJCW91dHB1dFtpXSArPSBvdXRwdXRbaSAtIDFdOwoJCQl9CgkJfTsKCQlyZXR1cm4gb3V0cHV0OwoJCT4KCX0=",
  sl.annotateFunction(function (_n, _h, _l, _cum, _snorm) {
    /* Primitive */
    function covariance(i, h) {
      if (i === 0) {
        return 1;
      }
      return (Math.pow(i - 1, 2 * h) - (2 * Math.pow(i, 2 * h)) +
        Math.pow(i + 1, 2 * h)) / 2;
    }
    const n = _n;
    const h = _h;
    const l = _l;
    const cum = _cum;
    const snorm = _snorm;
    const m = Math.pow(2, n);
    const phi = new Array(m);
    const psi = new Array(m);
    const cov = new Array(m);
    const output = new Array(m);
    output[0] = snorm();
    let v = 1;
    phi[0] = 0;
    for (let i = 0; i < m; i++) {
      cov[i] = covariance(i, h);
    }
    for (let i = 1; i < m; i++) {
      phi[i - 1] = cov[i];
      for (let j = 0; j < i - 1; j++) {
        psi[j] = phi[j];
        phi[i - 1] -= psi[j] * cov[i - j - 1];
      }
      phi[i - 1] /= v;
      for (let j = 0; j < i - 1; j++) {
        phi[j] = psi[j] - (phi[i - 1] * psi[i - j - 2]);
      }
      v *= 1 - (phi[i - 1] * phi[i - 1]);
      output[i] = 0;
      for (let j = 0; j < i; j++) {
        output[i] += phi[j] * output[i - j - 1];
      }
      output[i] += Math.sqrt(v) * snorm();
    }
    const scaling = Math.pow(l / m, h);
    for (let i = 0; i < m; i++) {
      output[i] = scaling * output[i];
      if (cum === 1 && i > 0) {
        output[i] += output[i - 1];
      }
    }
    return output;
  }, ["n", "h", "l", "cum", "snorm"]),
]]);
_declareMethodList_3(
  ["@RandomNumberGenerator"],
  "FractionalBrownianMotionProcess",
  [[
    ["hoskingMethod"],
    ["self", "t", "m", "h", "k"],
    "eyA6c2VsZiA6dCA6bSA6aCA6ayB8CgkJdW5jaGVja2VkSG9za2luZ01ldGhvZCgKCQkJRmxvYXQobSksCgkJCUZsb2F0KGgpLAoJCQlGbG9hdCh0KSwKCQkJRmxvYXQoay5ib29sZSksCgkJCXsKCQkJCXNlbGYubm9ybWFsRGlzdHJpYnV0aW9uKDAuMCwgMS4wKQoJCQl9CgkJKQoJfQ==",
    sl.annotateFunction(function (_self, _t, _m, _h, _k) {
      /* Statements */
      return _uncheckedHoskingMethod_5(
        _Float_1(_m),
        _Float_1(_h),
        _Float_1(_t),
        _Float_1(_boole_1(_k)),
        sl.annotateFunction(function () {
          /* Statements */
          return _normalDistribution_3(_self, 0.0, 1.0);
        }, []),
      );
    }, ["self", "t", "m", "h", "k"]),
  ], [
    ["hoskingMethodRandomFunction"],
    ["self", "h", "k", "t", "n"],
    "eyA6c2VsZiA6aCA6ayA6dCA6biB8CgkJbGV0IFt0TWluLCB0TWF4LCBkdF0gPSB0OwoJCWxldCB0aW1lTGlzdCA9IFt0TWluLCB0TWluICsgZHQgLi4gdE1heF07CgkJbGV0IGwgPSB0aW1lTGlzdC5zaXplOwoJCWxldCBtID0gbC5uZXh0UG93ZXJPZlR3by5sb2coMik7CgkJVGVtcG9yYWxEYXRhKAoJCQl7CgkJCQlbCgkJCQkJdGltZUxpc3QsCgkJCQkJc2VsZi5ob3NraW5nTWV0aG9kKHRNYXggLSB0TWluLCBtLCBoLCBrKS50YWtlKGwpCgkJCQldLnRyYW5zcG9zZQoJCQl9ICEgbgoJCSkKCX0=",
    sl.annotateFunction(function (_self, _h, _k, _t, _n) {
      /* Statements */
      let __SplVar1 = _assertIsOfSize_2(_t, 3n);
      let _tMin = _at_2(__SplVar1, 1n);
      let _tMax = _at_2(__SplVar1, 2n);
      let _dt = _at_2(__SplVar1, 3n);
      let _timeList = _listThenTo_3(_tMin, _plusSign_2(_tMin, _dt), _tMax);
      let _l = _size_1(_timeList);
      let _m = _log_2(_nextPowerOfTwo_1(_l), 2n);
      return _TemporalData_1(
        _exclamationMark_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _transpose_1([
              _timeList,
              _take_2(
                _hoskingMethod_5(
                  _self,
                  _hyphenMinus_2(_tMax, _tMin),
                  _m,
                  _h,
                  _k,
                ),
                _l,
              ),
            ]);
          }, []),
          _n,
        ),
      );
    }, ["self", "h", "k", "t", "n"]),
  ]],
);
