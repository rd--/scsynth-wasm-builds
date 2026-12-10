_declareMethodList_3(["Function"], "Integrals", [[
  ["adaptiveSimpsonsMethod"],
  ["f/1", "i", "epsilon"],
  "eyA6Zi8xIDppIDplcHNpbG9uIHwKCQlsZXQgbWVtID0geyA6YSA6ZmEgOmIgOmZiIHwKCQkJbGV0IG0gPSAoYSArIGIpIC8gMjsKCQkJbGV0IGZtID0gZihtKTsKCQkJbGV0IHMgPSAoYiAtIGEpLmFicyAvIDYgKiAoZmEgKyAoNCAqIGZtKSArIGZiKTsKCQkJW20gZm0gc10KCQl9OwoJCWxldCByZWMgPSB7IDphIDpmYSA6YiA6ZmIgOmVwc2lsb24gOndob2xlIDptIDpmbSB8CgkJCWxldCBbbG0sIGZsbSwgbGVmdF0gPSBtZW0oYSwgZmEsIG0sIGZtKTsKCQkJbGV0IFtybSwgZnJtLCByaWdodF0gPSBtZW0obSwgZm0sIGIsIGZiKTsKCQkJbGV0IGRlbHRhID0gbGVmdCArIHJpZ2h0IC0gd2hvbGU7CgkJCShkZWx0YS5hYnMgPD0gKGVwc2lsb24gKiAxNSkpLmlmIHsKCQkJCWxlZnQgKyByaWdodCArIChkZWx0YSAvIDE1KQoJCQl9IHsKCQkJCXJlYyhhLCBmYSwgbSwgZm0sIGVwc2lsb24gLyAyLCBsZWZ0LCBsbSwgZmxtKQoJCQkJKwoJCQkJcmVjKG0sIGZtLCBiLCBmYiwgZXBzaWxvbiAvIDIsIHJpZ2h0LCBybSwgZnJtKQoJCQl9CgkJfTsKCQlsZXQgYSA9IGlbMV07CgkJbGV0IGIgPSBpWzJdOwoJCWxldCBmYSA9IGYoYSk7CgkJbGV0IGZiID0gZihiKTsKCQlsZXQgW20sIGZtLCB3aG9sZV0gPSBtZW0oYSwgZmEsIGIsIGZiKTsKCQlyZWMoYSwgZmEsIGIsIGZiLCBlcHNpbG9uLCB3aG9sZSwgbSwgZm0pCgl9",
  sl.annotateFunction(function (_f_1, _i, _epsilon) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _i, _epsilon",
    ); /* Statements */
    let _mem_4 = sl.annotateFunction(function (_a, _fa, _b, _fb) {
      /* Statements */
      let _m = _solidus_2(_plusSign_2(_a, _b), 2n);
      let _fm = _f_1(_m);
      let _s = _asterisk_2(
        _solidus_2(_abs_1(_hyphenMinus_2(_b, _a)), 6n),
        _plusSign_2(_plusSign_2(_fa, _asterisk_2(4n, _fm)), _fb),
      );
      return [_m, _fm, _s];
    }, ["a", "fa", "b", "fb"]);
    sl.splArityCheck(_mem_4, 4, "Initializer: _mem_4");
    let _rec_8 = sl.annotateFunction(
      function (_a, _fa, _b, _fb, _epsilon, _whole, _m, _fm) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_mem_4(_a, _fa, _m, _fm), 3n);
        let _lm = _at_2(__SplVar1, 1n);
        let _flm = _at_2(__SplVar1, 2n);
        let _left = _at_2(__SplVar1, 3n);
        let __SplVar2 = _assertIsOfSize_2(_mem_4(_m, _fm, _b, _fb), 3n);
        let _rm = _at_2(__SplVar2, 1n);
        let _frm = _at_2(__SplVar2, 2n);
        let _right = _at_2(__SplVar2, 3n);
        let _delta = _hyphenMinus_2(_plusSign_2(_left, _right), _whole);
        return _if_3(
          _lessThanSignEqualsSign_2(_abs_1(_delta), _asterisk_2(_epsilon, 15n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _plusSign_2(_left, _right),
              _solidus_2(_delta, 15n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _rec_8(
                _a,
                _fa,
                _m,
                _fm,
                _solidus_2(_epsilon, 2n),
                _left,
                _lm,
                _flm,
              ),
              _rec_8(
                _m,
                _fm,
                _b,
                _fb,
                _solidus_2(_epsilon, 2n),
                _right,
                _rm,
                _frm,
              ),
            );
          }, []),
        );
      },
      ["a", "fa", "b", "fb", "epsilon", "whole", "m", "fm"],
    );
    sl.splArityCheck(_rec_8, 8, "Initializer: _rec_8");
    let _a = _at_2(_i, 1n);
    let _b = _at_2(_i, 2n);
    let _fa = _f_1(_a);
    let _fb = _f_1(_b);
    let __SplVar3 = _assertIsOfSize_2(_mem_4(_a, _fa, _b, _fb), 3n);
    let _m = _at_2(__SplVar3, 1n);
    let _fm = _at_2(__SplVar3, 2n);
    let _whole = _at_2(__SplVar3, 3n);
    return _rec_8(_a, _fa, _b, _fb, _epsilon, _whole, _m, _fm);
  }, ["f/1", "i", "epsilon"]),
], [
  ["adaptiveSimpsonsMethod"],
  ["f/1", "i"],
  "eyA6Zi8xIDppIHwKCQlhZGFwdGl2ZVNpbXBzb25zTWV0aG9kKGYvMSwgaSwgMUUtOSkKCX0=",
  sl.annotateFunction(function (_f_1, _i) {
    sl.splArityCheck(_f_1, 1, "Function definition: _f_1, _i"); /* Statements */
    return _adaptiveSimpsonsMethod_3(
      _f_1,
      _i,
      _times_2(1n, _power_2(10n, -9n)),
    );
  }, ["f/1", "i"]),
], [
  ["trapezoidalRule"],
  ["f/1", "interval", "n"],
  "eyA6Zi8xIDppbnRlcnZhbCA6biB8CgkJbGV0IFthLCBiXSA9IGludGVydmFsLm1pbk1heDsKCQlsZXQgc3RlcFNpemUgPSAoYiAtIGEpIC8gbjsKCQlsZXQgaW50ZWdyYWwgPSAoZihhKSArIGYoYikpIC8gMjsKCQlsZXQgeCA9IGEgKyBzdGVwU2l6ZTsKCQl7IHggPCBiIH0ud2hpbGVUcnVlIHsKCQkJaW50ZWdyYWwgOj0gaW50ZWdyYWwgKyBmKHgpOwoJCQl4IDo9IHggKyBzdGVwU2l6ZQoJCX07CgkJaW50ZWdyYWwgKiBzdGVwU2l6ZQoJfQ==",
  sl.annotateFunction(function (_f_1, _interval, _n) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _interval, _n",
    ); /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_minMax_1(_interval), 2n);
    let _a = _at_2(__SplVar4, 1n);
    let _b = _at_2(__SplVar4, 2n);
    let _stepSize = _solidus_2(_hyphenMinus_2(_b, _a), _n);
    let _integral = _solidus_2(_plusSign_2(_f_1(_a), _f_1(_b)), 2n);
    let _x = _plusSign_2(_a, _stepSize);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_x, _b);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _integral = _plusSign_2(_integral, _f_1(_x));
        return _x = _plusSign_2(_x, _stepSize);
      }, []),
    );
    return _asterisk_2(_integral, _stepSize);
  }, ["f/1", "interval", "n"]),
]]);
