_declareMethodList_3(["@Stream"], "RandomProcess", [[
  ["timeSeriesRandomFunction"],
  ["self", "t", "n"],
  "eyA6c2VsZiA6dCA6biB8CgkJbGV0IFt0TWluLCB0TWF4XSA9IHQ7CgkJVGVtcG9yYWxEYXRhKAoJCQl7CgkJCQlsZXQgYW5zd2VyID0gW107CgkJCQl7CgkJCQkJbGV0IFt0LCB4XSA9IHNlbGYubmV4dDsKCQkJCQl0IDo9IHQubWluKHRNYXgpOwoJCQkJCWFuc3dlci5hZGQhKFt0LCB4XSk7CgkJCQkJdCA8IHRNYXgKCQkJCX0ud2hpbGVUcnVlOwoJCQkJc2VsZi5yZXNldCE7CgkJCQlhbnN3ZXIKCQkJfSAhIG4KCQkpCgl9",
  sl.annotateFunction(function (_self, _t, _n) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_t, 2n);
    let _tMin = _at_2(__SplVar1, 1n);
    let _tMax = _at_2(__SplVar1, 2n);
    return _TemporalData_1(_exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _whileTrue_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar2 = _assertIsOfSize_2(_next_1(_self), 2n);
          let _t = _at_2(__SplVar2, 1n);
          let _x = _at_2(__SplVar2, 2n);
          _t = _min_2(_t, _tMax);
          _addInPlace_2(_answer, [_t, _x]);
          return _lessThanSign_2(_t, _tMax);
        }, []));
        _resetInPlace_1(_self);
        return _answer;
      }, []),
      _n,
    ));
  }, ["self", "t", "n"]),
], [
  ["valueSeriesRandomFunction"],
  ["self", "t", "n"],
  "eyA6c2VsZiA6dCA6biB8CgkJeyA6dGltZUxpc3QgfAoJCQlsZXQgYW5zd2VyID0gc2VsZi5uZXh0KHRpbWVMaXN0LnNpemUpOwoJCQlzZWxmLnJlc2V0ITsKCQkJYW5zd2VyCgkJfS5yZWd1bGFyVGVtcG9yYWxEYXRhKAoJCQlMaXN0KG4sICh0ICsrIFsxXSkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _t, _n) {
    /* Statements */
    return _regularTemporalData_2(
      sl.annotateFunction(function (_timeList) {
        /* Statements */
        let _answer = _next_2(_self, _size_1(_timeList));
        _resetInPlace_1(_self);
        return _answer;
      }, ["timeList"]),
      _List_2(_n, _plusSignPlusSign_2(_t, [1n])),
    );
  }, ["self", "t", "n"]),
]]);
_declareMethodList_3(["@RandomNumberGenerator"], "RandomProcess", [[
  ["eulerMaruyamaMethod"],
  ["self", "a/2", "b/2", "t", "y0"],
  "eyA6c2VsZiA6YS8yIDpiLzIgOnQgOnkwIHwKCQlsZXQgW3RNaW4sIHRNYXgsIGR0XSA9IHQ7CgkJbGV0IHRzID0gW3RNaW4sIHRNaW4gKyBkdCAuLiB0TWF4XTsKCQlsZXQgbiA9IHRzLnNpemU7CgkJbGV0IHlzID0gTGlzdChuLCAwKTsKCQlsZXQgZFcgPSB7IDpkdCB8CgkJCXNlbGYubm9ybWFsRGlzdHJpYnV0aW9uKDAsIGR0LnNxcnQpCgkJfTsKCQl5c1sxXSA6PSB5MDsKCQkyLnRvRG8obikgeyA6aSB8CgkJCWxldCB0ID0gdHNbaSAtIDFdOwoJCQlsZXQgeSA9IHlzW2kgLSAxXTsKCQkJbGV0IGR3ID0gZFcoZHQpOwoJCQl5c1tpXSA6PSB5ICsgKGEoeSwgdCkgKiBkdCkgKyAoYih5LCB0KSAqIGR3KQoJCX07CgkJW3RzLCB5c10KCX0=",
  sl.annotateFunction(function (_self, _a_2, _b_2, _t, _y0) {
    sl.splArityCheck(
      _a_2,
      2,
      "Function definition: _self, _a_2, _b_2, _t, _y0",
    );
    sl.splArityCheck(
      _b_2,
      2,
      "Function definition: _self, _a_2, _b_2, _t, _y0",
    ); /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_t, 3n);
    let _tMin = _at_2(__SplVar3, 1n);
    let _tMax = _at_2(__SplVar3, 2n);
    let _dt = _at_2(__SplVar3, 3n);
    let _ts = _listThenTo_3(_tMin, _plusSign_2(_tMin, _dt), _tMax);
    let _n = _size_1(_ts);
    let _ys = _List_2(_n, 0n);
    let _dW_1 = sl.annotateFunction(function (_dt) {
      /* Statements */
      return _normalDistribution_3(_self, 0n, _sqrt_1(_dt));
    }, ["dt"]);
    sl.splArityCheck(_dW_1, 1, "Initializer: _dW_1");
    _putInPlace_3(_ys, 1n, _y0);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _t = _at_2(_ts, _hyphenMinus_2(_i, 1n));
        let _y = _at_2(_ys, _hyphenMinus_2(_i, 1n));
        let _dw = _dW_1(_dt);
        return _putInPlace_3(
          _ys,
          _i,
          _plusSign_2(
            _plusSign_2(_y, _asterisk_2(_a_2(_y, _t), _dt)),
            _asterisk_2(_b_2(_y, _t), _dw),
          ),
        );
      }, ["i"]),
    );
    return [_ts, _ys];
  }, ["self", "a/2", "b/2", "t", "y0"]),
], [
  ["milsteinMethod"],
  ["self", "a/1", "b/1", "c/1", "t", "y0"],
  "eyA6c2VsZiA6YS8xIDpiLzEgOmMvMSA6dCA6eTAgfAoJCWxldCBbdE1pbiwgdE1heCwgZHRdID0gdDsKCQlsZXQgdHMgPSBbdE1pbiwgdE1pbiArIGR0IC4uIHRNYXhdOwoJCWxldCBuID0gdHMuc2l6ZTsKCQlsZXQgeXMgPSBMaXN0KG4sIDApOwoJCWxldCBkVyA9IHsgOmR0IHwKCQkJc2VsZi5ub3JtYWxEaXN0cmlidXRpb24oMCwgZHQuc3FydCkKCQl9OwoJCXlzWzFdIDo9IHkwOwoJCTIudG9EbyhuKSB7IDppIHwKCQkJbGV0IHkgPSB5c1tpIC0gMV07CgkJCWxldCBkdyA9IGRXKGR0KTsKCQkJeXNbaV0gOj0geSArIChhKHkpICogZHQpICsgKGIoeSkgKiBkdykgKyAoMC41ICogYyh5KSAqIChkdy5zcXVhcmUgLSBkdCkpCgkJfTsKCQlbdHMsIHlzXQoJfQ==",
  sl.annotateFunction(function (_self, _a_1, _b_1, _c_1, _t, _y0) {
    sl.splArityCheck(
      _a_1,
      1,
      "Function definition: _self, _a_1, _b_1, _c_1, _t, _y0",
    );
    sl.splArityCheck(
      _b_1,
      1,
      "Function definition: _self, _a_1, _b_1, _c_1, _t, _y0",
    );
    sl.splArityCheck(
      _c_1,
      1,
      "Function definition: _self, _a_1, _b_1, _c_1, _t, _y0",
    ); /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_t, 3n);
    let _tMin = _at_2(__SplVar4, 1n);
    let _tMax = _at_2(__SplVar4, 2n);
    let _dt = _at_2(__SplVar4, 3n);
    let _ts = _listThenTo_3(_tMin, _plusSign_2(_tMin, _dt), _tMax);
    let _n = _size_1(_ts);
    let _ys = _List_2(_n, 0n);
    let _dW_1 = sl.annotateFunction(function (_dt) {
      /* Statements */
      return _normalDistribution_3(_self, 0n, _sqrt_1(_dt));
    }, ["dt"]);
    sl.splArityCheck(_dW_1, 1, "Initializer: _dW_1");
    _putInPlace_3(_ys, 1n, _y0);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _y = _at_2(_ys, _hyphenMinus_2(_i, 1n));
        let _dw = _dW_1(_dt);
        return _putInPlace_3(
          _ys,
          _i,
          _plusSign_2(
            _plusSign_2(
              _plusSign_2(_y, _asterisk_2(_a_1(_y), _dt)),
              _asterisk_2(_b_1(_y), _dw),
            ),
            _asterisk_2(
              _asterisk_2(0.5, _c_1(_y)),
              _hyphenMinus_2(_square_1(_dw), _dt),
            ),
          ),
        );
      }, ["i"]),
    );
    return [_ts, _ys];
  }, ["self", "a/1", "b/1", "c/1", "t", "y0"]),
]]);
