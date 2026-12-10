_declareType_6(
  "BrownianBridgeProcess",
  false,
  "BrownianBridgeProcess",
  ["@Object"],
  ["sigma", "start", "end"],
  "Float",
);
_declareMethodList_3(["BrownianBridgeProcess"], "BrownianBridgeProcess", [[
  ["randomFunction"],
  ["self", "r", "t", "n"],
  "eyA6c2VsZiA6ciA6dCA6biB8CgkJbGV0IHNpZ21hID0gc2VsZi5zaWdtYTsKCQlsZXQgW3QxLCB4MV0gPSBzZWxmLnN0YXJ0OwoJCWxldCBbdDIsIHgyXSA9IHNlbGYuZW5kOwoJCWxldCBhID0geyA6eSA6dCB8ICh4MiAtIHkpIC8gKHQyIC0gdCkgfTsKCQlsZXQgYiA9IHsgOnkgOnQgfCBzaWdtYSB9OwoJCWxldCBbdE1pbiwgdE1heCwgZHRdID0gdDsKCQkodDEgIT0gdE1pbiB8IHsgdDIgIT0gdE1heCB9KS5pZiB7CgkJCXNlbGYuZXJyb3IoJ3JhbmRvbUZ1bmN0aW9uOiBpbnZhbGlkIHQnKQoJCX0gewoJCQlUZW1wb3JhbERhdGEoCgkJCQl7CgkJCQkJbGV0IFtwLCBxXSA9IHIuZXVsZXJNYXJ1eWFtYU1ldGhvZChhLzIsIGIvMiwgdCwgeDEpOwoJCQkJCWxldCBrID0gcS5zaXplOwoJCQkJCXFba10gOj0geDI7CgkJCQkJW3AsIHFdLnRyYW5zcG9zZQoJCQkJfSAhIG4KCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _r, _t, _n) {
    /* Statements */
    let _sigma = _sigma_1(_self);
    let __SplVar1 = _assertIsOfSize_2(_start_1(_self), 2n);
    let _t1 = _at_2(__SplVar1, 1n);
    let _x1 = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2(_end_1(_self), 2n);
    let _t2 = _at_2(__SplVar2, 1n);
    let _x2 = _at_2(__SplVar2, 2n);
    let _a_2 = sl.annotateFunction(function (_y, _t) {
      /* Statements */
      return _solidus_2(_hyphenMinus_2(_x2, _y), _hyphenMinus_2(_t2, _t));
    }, ["y", "t"]);
    sl.splArityCheck(_a_2, 2, "Initializer: _a_2");
    let _b_2 = sl.annotateFunction(function (_y, _t) {
      /* Statements */
      return _sigma;
    }, ["y", "t"]);
    sl.splArityCheck(_b_2, 2, "Initializer: _b_2");
    let __SplVar3 = _assertIsOfSize_2(_t, 3n);
    let _tMin = _at_2(__SplVar3, 1n);
    let _tMax = _at_2(__SplVar3, 2n);
    let _dt = _at_2(__SplVar3, 3n);
    return _if_3(
      _verticalLine_2(
        _exclamationMarkEqualsSign_2(_t1, _tMin),
        sl.annotateFunction(function () {
          /* Statements */
          return _exclamationMarkEqualsSign_2(_t2, _tMax);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "randomFunction: invalid t");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _TemporalData_1(
          _exclamationMark_2(
            sl.annotateFunction(function () {
              /* Statements */
              let __SplVar4 = _assertIsOfSize_2(
                _eulerMaruyamaMethod_5(_r, _a_2, _b_2, _t, _x1),
                2n,
              );
              let _p = _at_2(__SplVar4, 1n);
              let _q = _at_2(__SplVar4, 2n);
              let _k = _size_1(_q);
              _putInPlace_3(_q, _k, _x2);
              return _transpose_1([_p, _q]);
            }, []),
            _n,
          ),
        );
      }, []),
    );
  }, ["self", "r", "t", "n"]),
]]);
_declareMethodList_3(["Float"], "BrownianBridgeProcess", [[
  ["BrownianBridgeProcess"],
  ["sigma", "start", "end"],
  "eyA6c2lnbWEgOnN0YXJ0IEZsb2F0VmVjdG9yIDplbmQgRmxvYXRWZWN0b3IgfAoJCXVuY2hlY2tlZEJyb3duaWFuQnJpZGdlUHJvY2VzcyhzaWdtYSwgc3RhcnQsIGVuZCkKCX0=",
  sl.annotateFunction(function (_sigma, _start, _end) {
    /* Statements */
    _start = _FloatVector_1(_start);
    _end = _FloatVector_1(_end);
    return _uncheckedBrownianBridgeProcess_3(_sigma, _start, _end);
  }, ["sigma", "start", "end"]),
]]);
