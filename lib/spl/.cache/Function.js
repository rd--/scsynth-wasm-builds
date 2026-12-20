/*  Requires: Object  */

_declareType_6("Function", true, "Function", ["@Object", "@Equal"], [], null);
_declareMethodList_3(["Function"], "Function", [[
  ["apply", "nullaryApply"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlzZWxmKCkKCX0=",
  function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    );

    return _self_0();
  },
], [
  ["apply", "unaryApply"],
  ["self/1", "p1"],
  "eyA6c2VsZi8xIDpwMSB8CgkJc2VsZihwMSkKCX0=",
  function (_self_1, _p1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _p1",
    );

    return _self_1(_p1);
  },
], [
  ["apply", "binaryApply"],
  ["self/2", "p1", "p2"],
  "eyA6c2VsZi8yIDpwMSA6cDIgfAoJCXNlbGYocDEsIHAyKQoJfQ==",
  function (_self_2, _p1, _p2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _p1, _p2",
    );

    return _self_2(_p1, _p2);
  },
], [
  ["apply", "ternaryApply"],
  ["self/3", "p1", "p2", "p3"],
  "eyA6c2VsZi8zIDpwMSA6cDIgOnAzIHwKCQlzZWxmKHAxLCBwMiwgcDMpCgl9",
  function (_self_3, _p1, _p2, _p3) {
    sl.splArityCheck(
      _self_3,
      3,
      "Function definition: _self_3, _p1, _p2, _p3",
    );

    return _self_3(_p1, _p2, _p3);
  },
], [
  ["apply", "quaternaryApply"],
  ["self/4", "p1", "p2", "p3", "p4"],
  "eyA6c2VsZi80IDpwMSA6cDIgOnAzIDpwNCB8CgkJc2VsZihwMSwgcDIsIHAzLCBwNCkKCX0=",
  function (_self_4, _p1, _p2, _p3, _p4) {
    sl.splArityCheck(
      _self_4,
      4,
      "Function definition: _self_4, _p1, _p2, _p3, _p4",
    );

    return _self_4(_p1, _p2, _p3, _p4);
  },
], [
  ["apply", "quinaryApply"],
  ["self/5", "p1", "p2", "p3", "p4", "p5"],
  "eyA6c2VsZi81IDpwMSA6cDIgOnAzIDpwNCA6cDUgfAoJCXNlbGYocDEsIHAyLCBwMywgcDQsIHA1KQoJfQ==",
  function (_self_5, _p1, _p2, _p3, _p4, _p5) {
    sl.splArityCheck(
      _self_5,
      5,
      "Function definition: _self_5, _p1, _p2, _p3, _p4, _p5",
    );

    return _self_5(_p1, _p2, _p3, _p4, _p5);
  },
], [
  ["apply", "senaryApply"],
  ["self/5", "p1", "p2", "p3", "p4", "p5", "p6"],
  "eyA6c2VsZi81IDpwMSA6cDIgOnAzIDpwNCA6cDUgOnA2IHwKCQlzZWxmKHAxLCBwMiwgcDMsIHA0LCBwNSwgcDYpCgl9",
  function (_self_5, _p1, _p2, _p3, _p4, _p5, _p6) {
    sl.splArityCheck(
      _self_5,
      5,
      "Function definition: _self_5, _p1, _p2, _p3, _p4, _p5, _p6",
    );

    return _self_6(_p1, _p2, _p3, _p4, _p5, _p6);
  },
], [
  ["applyList"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCTxwcmltaXRpdmU6CS8qIChGdW5jdGlvbiwgTGlzdCkgLT4gVW5rbm93biAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYUxpc3Q7CgkJaWYgKHNsLmlzSnNMaXN0KHAyKSAmJiAoQmlnSW50KHAxLmxlbmd0aCkgPT09IEJpZ0ludChwMi5sZW5ndGgpKSkgewoJCQlyZXR1cm4gcDEoLi4uIHAyKTsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ2FwcGx5TGlzdDogYXJndW1lbnQgaXMgbm90IGEgbGlzdCBvciBub3Qgb2YgcmVxdWlyZWQgc2l6ZScsIFthTGlzdF0pCgl9",
  function (_self, _aList) {
    const p1 = _self;
    const p2 = _aList;
    if (sl.isJsList(p2) && (BigInt(p1.length) === BigInt(p2.length))) {
      return p1(...p2);
    }
    return _error_3(
      _self,
      "applyList: argument is not a list or not of required size",
      [_aList],
    );
  },
], [
  ["argumentCount", "arity"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZ1bmN0aW9uKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gQmlnSW50KHAxLmxlbmd0aCk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.length);
  },
], [
  ["array"],
  ["aFunction", "shape"],
  "eyA6YUZ1bmN0aW9uIDpzaGFwZSB8CgkJc2hhcGUuc2l6ZS5jYXNlT2YoCgkJCVsKCQkJCTFMIC0+IHsgYUZ1bmN0aW9uLnRhYmxlKDFMLnRvKHNoYXBlWzFMXSkpIH0sCgkJCQkyTCAtPiB7IGFGdW5jdGlvbi50YWJsZSgxTC50byhzaGFwZVsxTF0pLCAxTC50byhzaGFwZVsyTF0pKSB9LAoJCQkJM0wgLT4geyBhRnVuY3Rpb24udGFibGUoMUwudG8oc2hhcGVbMUxdKSwgMUwudG8oc2hhcGVbMkxdKSwgMUwudG8oc2hhcGVbM0xdKSkgfQoJCQldCgkJKSB7CgkJCWFGdW5jdGlvbi5lcnJvcignYXJyYXk6IG5vdCB2ZWN0b3Igb3IgbWF0cml4IG9yIHZvbHVtZScpCgkJfQoJfQ==",
  function (_aFunction, _shape) {
    return _caseOf_3(_size_1(_shape), [
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return _table_2(_aFunction, _to_2(1n, _at_2(_shape, 1n)));
      }),
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return _table_3(
          _aFunction,
          _to_2(1n, _at_2(_shape, 1n)),
          _to_2(1n, _at_2(_shape, 2n)),
        );
      }),
      _hyphenMinusGreaterThanSign_2(3n, function () {
        return _table_4(
          _aFunction,
          _to_2(1n, _at_2(_shape, 1n)),
          _to_2(1n, _at_2(_shape, 2n)),
          _to_2(1n, _at_2(_shape, 3n)),
        );
      }),
    ], function () {
      return _error_2(_aFunction, "array: not vector or matrix or volume");
    });
  },
], [
  ["arrayFilter"],
  ["aFunction/1", "aList", "anInteger"],
  "eyA6YUZ1bmN0aW9uLzEgOmFMaXN0IDphbkludGVnZXIgfAoJCTFMLnRvKGFMaXN0LnNpemUpLmNvbGxlY3QgeyA6aSB8CgkJCWFGdW5jdGlvbihhTGlzdC5jb3B5RnJvbVRvUGluKGkgLSBhbkludGVnZXIsIGkgKyBhbkludGVnZXIpKQoJCX0KCX0=",
  function (_aFunction_1, _aList, _anInteger) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _aList, _anInteger",
    );

    return _collect_2(_to_2(1n, _size_1(_aList)), function (_i) {
      return _aFunction_1(
        _copyFromToPin_3(
          _aList,
          _hyphenMinus_2(_i, _anInteger),
          _plusSign_2(_i, _anInteger),
        ),
      );
    });
  },
], [
  ["assert"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnQoc2VsZik7CgkJbmlsCgl9",
  function (_self) {
    _assert_2(_self, _self);
    return null;
  },
], [
  ["binaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYXJndW1lbnRDb3VudCA9IDJMKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5lcnJvcignYmluYXJ5RnVuY3Rpb246IG5vdCBiaW5hcnkgZmN1bnRpb24nKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_equalsSign_2(_argumentCount_1(_self), 2n), function () {
      return _self;
    }, function () {
      return _error_2(_self, "binaryFunction: not binary fcuntion");
    });
  },
], [
  ["blockMap"],
  ["aFunction/1", "aList", "n", "d"],
  "eyA6YUZ1bmN0aW9uLzEgOmFMaXN0IDpuIDpkIHwKCQlsZXQgYW5zd2VyID0gW107CgkJbGV0IGluZGV4ID0gMUw7CgkJMUwudG9CeShhTGlzdC5zaXplIC0gbiArIDFMLCBkKS5jb2xsZWN0IHsgOmkgfAoJCQlhbnN3ZXIuYWRkIShhRnVuY3Rpb24oYUxpc3QuY29weUZyb21UbyhpLCBpICsgbiAtIDFMKSkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_aFunction_1, _aList, _n, _d) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _aList, _n, _d",
    );

    let _answer = [];
    let _index = 1n;
    _collect_2(
      _toBy_3(1n, _plusSign_2(_hyphenMinus_2(_size_1(_aList), _n), 1n), _d),
      function (_i) {
        return _addInPlace_2(
          _answer,
          _aFunction_1(
            _copyFromTo_3(_aList, _i, _hyphenMinus_2(_plusSign_2(_i, _n), 1n)),
          ),
        );
      },
    );
    return _answer;
  },
], [
  ["clip"],
  ["aFunction/1", "min", "max", "vMin", "vMax"],
  "eyA6YUZ1bmN0aW9uLzEgOm1pbiA6bWF4IDp2TWluIDp2TWF4IHwKCQl7IDp4IHwKCQkJYUZ1bmN0aW9uKHgpLmNsaXAobWluLCBtYXgsIHZNaW4sIHZNYXgpCgkJfQoJfQ==",
  function (_aFunction_1, _min, _max, _vMin, _vMax) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _min, _max, _vMin, _vMax",
    );

    return function (_x) {
      return _clip_5(_aFunction_1(_x), _min, _max, _vMin, _vMax);
    };
  },
], [
  ["clip"],
  ["aFunction/1", "min", "max"],
  "eyA6YUZ1bmN0aW9uLzEgOm1pbiA6bWF4IHwKCQl7IDp4IHwKCQkJYUZ1bmN0aW9uKHgpLmNsaXAobWluLCBtYXgpCgkJfQoJfQ==",
  function (_aFunction_1, _min, _max) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _min, _max",
    );

    return function (_x) {
      return _clip_3(_aFunction_1(_x), _min, _max);
    };
  },
], [
  ["composeLeft", "compose"],
  ["self/1", "aFunction/1"],
  "eyA6c2VsZi8xIDphRnVuY3Rpb24vMSB8CgkJeyA6YW5PYmplY3QgfAoJCQlzZWxmKGFGdW5jdGlvbihhbk9iamVjdCkpCgkJfQoJfQ==",
  function (_self_1, _aFunction_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _aFunction_1",
    );
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self_1, _aFunction_1",
    );

    return function (_anObject) {
      return _self_1(_aFunction_1(_anObject));
    };
  },
], [
  ["composeRight"],
  ["self/1", "aFunction/1"],
  "eyA6c2VsZi8xIDphRnVuY3Rpb24vMSB8CgkJeyA6YW5PYmplY3QgfAoJCQlhRnVuY3Rpb24oc2VsZihhbk9iamVjdCkpCgkJfQoJfQ==",
  function (_self_1, _aFunction_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _aFunction_1",
    );
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self_1, _aFunction_1",
    );

    return function (_anObject) {
      return _aFunction_1(_self_1(_anObject));
    };
  },
], [
  ["convergentSeries"],
  ["f/1", "i", "j", "k", "epsilon", "g/2"],
  "eyA6Zi8xIDppIDpqIDprIDplcHNpbG9uIDpnLzIgfAoJCWxldCByID0gZihpKTsKCQlsZXQgdSA9IEluZmluaXR5OwoJCWxldCBjID0gai5taW4oMTAwXzAwMEwpOwoJCXsKCQkJYyA+IDBMICYgewoJCQkJdSA+PSBlcHNpbG9uCgkJCX0KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCB0ID0gcjsKCQkJaSA6PSBpICsgazsKCQkJYyA6PSBjIC0gMUw7CgkJCXIgOj0gZyhyLCBmKGkpKTsKCQkJdSA6PSAociAtIHQpLmFicwoJCX07CgkJKGMgPSAwTCkuaWZUcnVlIHsKCQkJdS53YXJuaW5nKCdjb252ZXJnZW50U2VyaWVzOiBkaWQgbm90IGNvbnZlcmdlJywgW2ksIGosIGssIHIsIHVdKQoJCX07CgkJcgoJfQ==",
  function (_f_1, _i, _j, _k, _epsilon, _g_2) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _i, _j, _k, _epsilon, _g_2",
    );
    sl.splArityCheck(
      _g_2,
      2,
      "Function definition: _f_1, _i, _j, _k, _epsilon, _g_2",
    );

    let _r = _f_1(_i);
    let _u = Infinity;
    let _c = _min_2(_j, 100000n);
    _whileTrue_2(function () {
      return _ampersand_2(_greaterThanSign_2(_c, 0n), function () {
        return _greaterThanSignEqualsSign_2(_u, _epsilon);
      });
    }, function () {
      let _t = _r;
      _i = _plusSign_2(_i, _k);
      _c = _hyphenMinus_2(_c, 1n);
      _r = _g_2(_r, _f_1(_i));
      return _u = _abs_1(_hyphenMinus_2(_r, _t));
    });
    _ifTrue_2(_equalsSign_2(_c, 0n), function () {
      return _warning_3(_u, "convergentSeries: did not converge", [
        _i,
        _j,
        _k,
        _r,
        _u,
      ]);
    });
    return _r;
  },
], [
  ["convergentSeries"],
  ["f/1", "i"],
  "eyA6Zi8xIDppIHwKCQljb252ZXJnZW50U2VyaWVzKGYvMSwgaSwgMTAwMEwsIDFMLCAxRS0xNiwgKykKCX0=",
  function (_f_1, _i) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _i",
    );

    return _convergentSeries_6(
      _f_1,
      _i,
      1000n,
      1n,
      _times_2(1n, _power_2(10n, -16n)),
      _plusSign_2,
    );
  },
], [
  ["cull"],
  ["self", "firstArg"],
  "eyA6c2VsZiA6Zmlyc3RBcmcgfAoJCXNlbGYuYXJndW1lbnRDb3VudC5jYXNlT2YoCgkJCVsKCQkJCTAgLT4geyBzZWxmLm51bGxhcnlBcHBseSB9LAoJCQkJMSAtPiB7IHNlbGYudW5hcnlBcHBseShmaXJzdEFyZykgfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ2N1bGw6IGsgPiAxJykKCQl9Cgl9",
  function (_self, _firstArg) {
    return _caseOf_3(_argumentCount_1(_self), [
      _hyphenMinusGreaterThanSign_2(0n, function () {
        return _nullaryApply_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return _unaryApply_2(_self, _firstArg);
      }),
    ], function () {
      return _error_2(_self, "cull: k > 1");
    });
  },
], [
  ["cull"],
  ["self", "firstArg", "secondArg"],
  "eyA6c2VsZiA6Zmlyc3RBcmcgOnNlY29uZEFyZyB8CgkJc2VsZi5hcmd1bWVudENvdW50LmNhc2VPZigKCQkJWwoJCQkJMCAtPiB7IHNlbGYubnVsbGFyeUFwcGx5IH0sCgkJCQkxIC0+IHsgc2VsZi51bmFyeUFwcGx5KGZpcnN0QXJnKSB9LAoJCQkJMiAtPiB7IHNlbGYuYmluYXJ5QXBwbHkoZmlyc3RBcmcsIHNlY29uZEFyZykgfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ2N1bGw6IGsgPiAyJykKCQl9Cgl9",
  function (_self, _firstArg, _secondArg) {
    return _caseOf_3(_argumentCount_1(_self), [
      _hyphenMinusGreaterThanSign_2(0n, function () {
        return _nullaryApply_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return _unaryApply_2(_self, _firstArg);
      }),
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return _binaryApply_3(_self, _firstArg, _secondArg);
      }),
    ], function () {
      return _error_2(_self, "cull: k > 2");
    });
  },
], [
  ["cull"],
  ["self", "firstArg", "secondArg", "thirdArg"],
  "eyA6c2VsZiA6Zmlyc3RBcmcgOnNlY29uZEFyZyA6dGhpcmRBcmcgfAoJCXNlbGYuYXJndW1lbnRDb3VudC5jYXNlT2YoCgkJCVsKCQkJCTAgLT4geyBzZWxmLm51bGxhcnlBcHBseSB9LAoJCQkJMSAtPiB7IHNlbGYudW5hcnlBcHBseShmaXJzdEFyZykgfSwKCQkJCTIgLT4geyBzZWxmLmJpbmFyeUFwcGx5KGZpcnN0QXJnLCBzZWNvbmRBcmcpIH0sCgkJCQkzIC0+IHsgc2VsZi50ZXJuYXJ5QXBwbHkoZmlyc3RBcmcsIHNlY29uZEFyZywgdGhpcmRBcmcpIH0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCdjdWxsOiBrID4gMycpCgkJfQoJfQ==",
  function (_self, _firstArg, _secondArg, _thirdArg) {
    return _caseOf_3(_argumentCount_1(_self), [
      _hyphenMinusGreaterThanSign_2(0n, function () {
        return _nullaryApply_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return _unaryApply_2(_self, _firstArg);
      }),
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return _binaryApply_3(_self, _firstArg, _secondArg);
      }),
      _hyphenMinusGreaterThanSign_2(3n, function () {
        return _ternaryApply_4(_self, _firstArg, _secondArg, _thirdArg);
      }),
    ], function () {
      return _error_2(_self, "cull: k > 3");
    });
  },
], [
  ["cull"],
  ["self", "firstArg", "secondArg", "thirdArg", "fourthArg"],
  "eyA6c2VsZiA6Zmlyc3RBcmcgOnNlY29uZEFyZyA6dGhpcmRBcmcgOmZvdXJ0aEFyZyB8CgkJc2VsZi5hcmd1bWVudENvdW50LmNhc2VPZigKCQkJWwoJCQkJMCAtPiB7IHNlbGYubnVsbGFyeUFwcGx5IH0sCgkJCQkxIC0+IHsgc2VsZi51bmFyeUFwcGx5KGZpcnN0QXJnKSB9LAoJCQkJMiAtPiB7IHNlbGYuYmluYXJ5QXBwbHkoZmlyc3RBcmcsIHNlY29uZEFyZykgfSwKCQkJCTMgLT4geyBzZWxmLnRlcm5hcnlBcHBseShmaXJzdEFyZywgc2Vjb25kQXJnLCB0aGlyZEFyZykgfSwKCQkJCTQgLT4geyBzZWxmLnF1YXRlcm5hcnlBcHBseShmaXJzdEFyZywgc2Vjb25kQXJnLCB0aGlyZEFyZywgZm91cnRoQXJnKSB9CgkJCV0KCQkpIHsKCQkJc2VsZi5lcnJvcignY3VsbDogayA+IDQnKQoJCX0KCX0=",
  function (_self, _firstArg, _secondArg, _thirdArg, _fourthArg) {
    return _caseOf_3(_argumentCount_1(_self), [
      _hyphenMinusGreaterThanSign_2(0n, function () {
        return _nullaryApply_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return _unaryApply_2(_self, _firstArg);
      }),
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return _binaryApply_3(_self, _firstArg, _secondArg);
      }),
      _hyphenMinusGreaterThanSign_2(3n, function () {
        return _ternaryApply_4(_self, _firstArg, _secondArg, _thirdArg);
      }),
      _hyphenMinusGreaterThanSign_2(4n, function () {
        return _quaternaryApply_5(
          _self,
          _firstArg,
          _secondArg,
          _thirdArg,
          _fourthArg,
        );
      }),
    ], function () {
      return _error_2(_self, "cull: k > 4");
    });
  },
], [
  ["dirichletConvolve"],
  ["f/1", "g/1"],
  "eyA6Zi8xIDpnLzEgfAoJCXsgOm4gfAoJCQluLmRpdmlzb3JTdW0geyA6ZCB8CgkJCQlmKGQpICogZyhuIC8vIGQpCgkJCX0KCQl9Cgl9",
  function (_f_1, _g_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _g_1",
    );
    sl.splArityCheck(
      _g_1,
      1,
      "Function definition: _f_1, _g_1",
    );

    return function (_n) {
      return _divisorSum_2(_n, function (_d) {
        return _asterisk_2(_f_1(_d), _g_1(_solidusSolidus_2(_n, _d)));
      });
    };
  },
], [
  ["dirichletInverse"],
  ["f/1"],
  "eyA6Zi8xIHwKCQlsZXQgaS8xID0geyA6biB8CgkJCShuID0gMUwpLmlmIHsKCQkJCTFMIC8gZigxKQoJCQl9IHsKCQkJCS0xTCAvIGYoMSkgKiBuLmRpdmlzb3JzLmFsbEJ1dExhc3Quc3VtIHsgOmQgfAoJCQkJCWYobiAvLyBkKSAqIGkoZCkKCQkJCX0KCQkJfQoJCX0ubWVtb2l6ZSh0cnVlKTsKCQlpLzEKCX0=",
  function (_f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1",
    );

    let _i_1 = _memoize_2(function (_n) {
      return _if_3(_equalsSign_2(_n, 1n), function () {
        return _solidus_2(1n, _f_1(1n));
      }, function () {
        return _asterisk_2(
          _solidus_2(-1n, _f_1(1n)),
          _sum_2(_allButLast_1(_divisors_1(_n)), function (_d) {
            return _asterisk_2(_f_1(_solidusSolidus_2(_n, _d)), _i_1(_d));
          }),
        );
      });
    }, true);
    sl.splArityCheck(
      _i_1,
      1,
      "Initializer: _i_1",
    );
    return _i_1;
  },
], [
  ["doWhileFalse"],
  ["self/0", "conditionFunction/0"],
  "eyA6c2VsZi8wIDpjb25kaXRpb25GdW5jdGlvbi8wIHwKCQlsZXQgYW5zd2VyID0gbmlsOwoJCXsKCQkJYW5zd2VyIDo9IHNlbGYoKTsKCQkJY29uZGl0aW9uRnVuY3Rpb24oKQoJCX0ud2hpbGVGYWxzZTsKCQlhbnN3ZXIKCX0=",
  function (_self_0, _conditionFunction_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _conditionFunction_0",
    );
    sl.splArityCheck(
      _conditionFunction_0,
      0,
      "Function definition: _self_0, _conditionFunction_0",
    );

    let _answer = null;
    _whileFalse_1(function () {
      _answer = _self_0();
      return _conditionFunction_0();
    });
    return _answer;
  },
], [
  ["doWhileTrue"],
  ["self/0", "conditionFunction/0"],
  "eyA6c2VsZi8wIDpjb25kaXRpb25GdW5jdGlvbi8wIHwKCQlsZXQgYW5zd2VyID0gbmlsOwoJCXsKCQkJYW5zd2VyIDo9IHNlbGYoKTsKCQkJY29uZGl0aW9uRnVuY3Rpb24oKQoJCX0ud2hpbGVUcnVlOwoJCWFuc3dlcgoJfQ==",
  function (_self_0, _conditionFunction_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _conditionFunction_0",
    );
    sl.splArityCheck(
      _conditionFunction_0,
      0,
      "Function definition: _self_0, _conditionFunction_0",
    );

    let _answer = null;
    _whileTrue_1(function () {
      _answer = _self_0();
      return _conditionFunction_0();
    });
    return _answer;
  },
], [
  ["duplicate", "exclamationMark"],
  ["self/0", "shape"],
  "eyA6c2VsZi8wIDpzaGFwZSB8CgkJeyA6dW51c2VkIHwKCQkJc2VsZigpCgkJfS5maWxsKHNoYXBlLm5lc3QpCgl9",
  function (_self_0, _shape) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _shape",
    );

    return _fill_2(function (_unused) {
      return _self_0();
    }, _nest_1(_shape));
  },
], [
  ["elementwise"],
  ["self/1", "x"],
  "eyA6c2VsZi8xIDp4IHwKCQl4LmlzQXRvbSB7CgkJCXNlbGYoeCkKCQl9IHsKCQkJeC5jb2xsZWN0KHNlbGYvMSkKCQl9Cgl9",
  function (_self_1, _x) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _x",
    );

    return _isAtom_3(_x, function () {
      return _self_1(_x);
    }, function () {
      return _collect_2(_x, _self_1);
    });
  },
], [
  ["elementwise"],
  ["self/2", "x", "y"],
  "eyA6c2VsZi8yIDp4IDp5IHwKCQkoCgkJCXguaXNBdG9tICYgewoJCQkJeS5pc0F0b20KCQkJfQoJCSkuaWYgewoJCQlzZWxmKHgsIHkpCgkJfSB7CgkJCXgubmVzdC53aXRoQ29sbGVjdCh5Lm5lc3QpIHsgOmkgOmogfAoJCQkJc2VsZi8yLmVsZW1lbnR3aXNlKGksIGopCgkJCX0KCQl9Cgl9",
  function (_self_2, _x, _y) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _x, _y",
    );

    return _if_3(
      _ampersand_2(_isAtom_1(_x), function () {
        return _isAtom_1(_y);
      }),
      function () {
        return _self_2(_x, _y);
      },
      function () {
        return _withCollect_3(_nest_1(_x), _nest_1(_y), function (_i, _j) {
          return _elementwise_3(_self_2, _i, _j);
        });
      },
    );
  },
], [
  ["elementwise"],
  ["self/3", "x", "y", "z"],
  "eyA6c2VsZi8zIDp4IDp5IDp6IHwKCQkoCgkJCXguaXNBdG9tICYgewoJCQkJeS5pc0F0b20gJiB7CgkJCQkJei5pc0F0b20KCQkJCX0KCQkJfQoJCSkuaWYgewoJCQlzZWxmKHgsIHksIHopCgkJfSB7CgkJCXgubmVzdC53aXRoV2l0aENvbGxlY3QoeS5uZXN0LCB6Lm5lc3QpIHsgOmkgOmogOmsgfAoJCQkJc2VsZi8zLmVsZW1lbnR3aXNlKGksIGosIGspCgkJCX0KCQl9Cgl9",
  function (_self_3, _x, _y, _z) {
    sl.splArityCheck(
      _self_3,
      3,
      "Function definition: _self_3, _x, _y, _z",
    );

    return _if_3(
      _ampersand_2(_isAtom_1(_x), function () {
        return _ampersand_2(_isAtom_1(_y), function () {
          return _isAtom_1(_z);
        });
      }),
      function () {
        return _self_3(_x, _y, _z);
      },
      function () {
        return _withWithCollect_4(
          _nest_1(_x),
          _nest_1(_y),
          _nest_1(_z),
          function (_i, _j, _k) {
            return _elementwise_4(_self_3, _i, _j, _k);
          },
        );
      },
    );
  },
], [
  ["emptySpecies"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQl7IDp1bnVzZWQgfAoJCQlzZWxmKCkKCQl9Cgl9",
  function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    );

    return function (_unused) {
      return _self_0();
    };
  },
], [
  ["ensure"],
  ["self/0", "aFunction/0"],
  "eyA6c2VsZi8wIDphRnVuY3Rpb24vMCB8CgkJPHByaW1pdGl2ZToJLyogKEZ1bmN0aW9uLCBGdW5jdGlvbikgLT4gVW5rbm93biAqLwoJCWNvbnN0IHAxID0gX3NlbGZfMDsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMDsKCQlsZXQgcmV0dXJuVmFsdWUgPSBudWxsOwoJCXRyeSB7CgkJCXJldHVyblZhbHVlID0gcDEoKTsKCQl9IGZpbmFsbHkgewoJCQlwMigpOwoJCX07CgkJcmV0dXJuIHJldHVyblZhbHVlOwoJCT4KCX0=",
  function (_self_0, _aFunction_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _aFunction_0",
    );
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self_0, _aFunction_0",
    );
    const p1 = _self_0;
    const p2 = _aFunction_0;
    let returnValue = null;
    try {
      returnValue = p1();
    } finally {
      p2();
    }
    return returnValue;
  },
], [
  ["fill"],
  ["aFunction/1", "shape"],
  "eyA6YUZ1bmN0aW9uLzEgOnNoYXBlIHwKCQlzaGFwZS5pc0VtcHR5LmlmIHsKCQkJYUZ1bmN0aW9uKDApCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBzaGFwZS5jb25zdGFudEFycmF5KG5pbCk7CgkJCXNoYXBlLnNoYXBlSW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJCWFuc3dlci5hdFBhdGhQdXQhKGluZGV4LCBhRnVuY3Rpb24oaW5kZXgpKQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  function (_aFunction_1, _shape) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _shape",
    );

    return _if_3(_isEmpty_1(_shape), function () {
      return _aFunction_1(0n);
    }, function () {
      let _answer = _constantArray_2(_shape, null);
      _shapeIndicesDo_2(_shape, function (_index) {
        return _atPathPutInPlace_3(_answer, _index, _aFunction_1(_index));
      });
      return _answer;
    });
  },
], [
  ["foldList"],
  ["f/2", "y", "x"],
  "eyA6Zi8yIDp5IDp4IHwKCQl4LmZvbGRMaXN0KHksIGYvMikKCX0=",
  function (_f_2, _y, _x) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _y, _x",
    );

    return _foldList_3(_x, _y, _f_2);
  },
], [
  ["foldList"],
  ["f/2", "x"],
  "eyA6Zi8yIDp4IHwKCQl4LmFsbEJ1dEZpcnN0LmZvbGRMaXN0KHhbMV0sIGYvMikKCX0=",
  function (_f_2, _x) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _x",
    );

    return _foldList_3(_allButFirst_1(_x), _at_2(_x, 1n), _f_2);
  },
], [
  ["foldPairList"],
  ["f/2", "y", "xList", "g/1"],
  "eyA6Zi8yIDp5IDp4TGlzdCA6Zy8xIHwKCQlsZXQgYSA9IFtdOwoJCXhMaXN0LmRvIHsgOnggfAoJCQlsZXQgciA9IGYoeSwgeCk7CgkJCWEuYWRkIShnKHIpKTsKCQkJeSA6PSByWzJdCgkJfTsKCQlhCgl9",
  function (_f_2, _y, _xList, _g_1) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _y, _xList, _g_1",
    );
    sl.splArityCheck(
      _g_1,
      1,
      "Function definition: _f_2, _y, _xList, _g_1",
    );

    let _a = [];
    _do_2(_xList, function (_x) {
      let _r = _f_2(_y, _x);
      _addInPlace_2(_a, _g_1(_r));
      return _y = _at_2(_r, 2n);
    });
    return _a;
  },
], [
  ["foldPairList"],
  ["f/2", "y", "xList"],
  "eyA6Zi8yIDp5IDp4TGlzdCB8CgkJZi8yLmZvbGRQYWlyTGlzdCh5LCB4TGlzdCwgZmlyc3QvMSkKCX0=",
  function (_f_2, _y, _xList) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _y, _xList",
    );

    return _foldPairList_4(_f_2, _y, _xList, _first_1);
  },
], [
  ["foldPairList"],
  ["f/2", "xList"],
  "eyA6Zi8yIDp4TGlzdCB8CgkJZi8yLmZvbGRQYWlyTGlzdCh4TGlzdFsxXSwgeExpc3QuYWxsQnV0Rmlyc3QpCgl9",
  function (_f_2, _xList) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _xList",
    );

    return _foldPairList_3(_f_2, _at_2(_xList, 1n), _allButFirst_1(_xList));
  },
], [
  ["hasError"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlsZXQgYW5zd2VyID0gZmFsc2U7CgkJc2VsZi8wLmlmRXJyb3IgeyA6dW51c2VkRXJyb3IgfAoJCQlhbnN3ZXIgOj0gdHJ1ZQoJCX07CgkJYW5zd2VyCgl9",
  function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    );

    let _answer = false;
    _ifError_2(_self_0, function (_unusedError) {
      return _answer = true;
    });
    return _answer;
  },
], [
  ["ifError"],
  ["self/0", "errorHandlerFunction/1"],
  "eyA6c2VsZi8wIDplcnJvckhhbmRsZXJGdW5jdGlvbi8xIHwKCQk8cHJpbWl0aXZlOgkvKiAoRnVuY3Rpb24sIEZ1bmN0aW9uKSAtPiBVbmtub3duICovCgkJY29uc3QgcDEgPSBfc2VsZl8wOwoJCWNvbnN0IHAyID0gX2Vycm9ySGFuZGxlckZ1bmN0aW9uXzE7CgkJdHJ5IHsKCQkJcmV0dXJuIHAxKCk7CgkJfSBjYXRjaCAoY2F1Z2h0VmFsdWUpIHsKCQkJaWYoY2F1Z2h0VmFsdWUgaW5zdGFuY2VvZiBFcnJvcikgewoJCQkJcmV0dXJuIHAyKGNhdWdodFZhbHVlKQoJCQl9IHsKCQkJCXRocm93IGNhdWdodFZhbHVlOwoJCQl9CgkJfQoJCT4KCX0=",
  function (_self_0, _errorHandlerFunction_1) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _errorHandlerFunction_1",
    );
    sl.splArityCheck(
      _errorHandlerFunction_1,
      1,
      "Function definition: _self_0, _errorHandlerFunction_1",
    );
    const p1 = _self_0;
    const p2 = _errorHandlerFunction_1;
    try {
      return p1();
    } catch (caughtValue) {
      if (caughtValue instanceof Error) {
        return p2(caughtValue);
      }
      {
        throw caughtValue;
      }
    }
  },
], [
  ["ignoreError"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlzZWxmLzAuaWZFcnJvciB7IDp1bnVzZWRFcnJvciB8CgkJCW5pbAoJCX0KCX0=",
  function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    );

    return _ifError_2(_self_0, function (_unusedError) {
      return null;
    });
  },
], [
  ["inner"],
  ["f/2", "p", "q", "g/2"],
  "eyA6Zi8yIDpwIDpxIDpnLzIgfAoJCWxldCBoLzIgPSBmLzIuZTsKCQlwLmlzVmVjdG9yLmlmIHsKCQkJcS5pc1ZlY3Rvci5pZiB7CgkJCQloKHAsIHEpLnJlZHVjZShnLzIpCgkJCX0gewoJCQkJcS5pc01hdHJpeC5pZiB7CgkJCQkJcS50cmFuc3Bvc2UuY29sbGVjdCB7IDplYWNoIHwKCQkJCQkJaChwLCBlYWNoKS5yZWR1Y2UoZy8yKQoJCQkJCX0KCQkJCX0gewoJCQkJCWYvMi5lcnJvcignaW5uZXI6IHEgbm90IHZlY3RvciBvciBtYXRyaXgnLCBbcCwgcV0pCgkJCQl9CgkJCX0KCQl9IHsKCQkJcC5pc01hdHJpeC5pZiB7CgkJCQlxLmlzVmVjdG9yLmlmIHsKCQkJCQlwLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJCWgoZWFjaCwgcSkucmVkdWNlKGcvMikKCQkJCQl9CgkJCQl9IHsKCQkJCQlxLmlzTWF0cml4LmlmIHsKCQkJCQkJcC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCQkJaW5uZXIoZi8yLCBlYWNoLCBxLCBnLzIpCgkJCQkJCX0KCQkJCQl9IHsKCQkJCQkJZi8yLmVycm9yKCdpbm5lcjogbm90IHZlY3RvciBvciBtYXRyaXgnLCBbcCwgcV0pCgkJCQkJfQoJCQkJfQoJCQl9IHsKCQkJCWYvMi5lcnJvcignaW5uZXI6IHAgbm90IHZlY3RvciBvciBtYXRyaXgnLCBbcCwgcV0pCgkJCX0KCQl9Cgl9",
  function (_f_2, _p, _q, _g_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _p, _q, _g_2",
    );
    sl.splArityCheck(
      _g_2,
      2,
      "Function definition: _f_2, _p, _q, _g_2",
    );

    let _h_2 = _e_1(_f_2);
    sl.splArityCheck(
      _h_2,
      2,
      "Initializer: _h_2",
    );
    return _if_3(_isVector_1(_p), function () {
      return _if_3(_isVector_1(_q), function () {
        return _reduce_2(_h_2(_p, _q), _g_2);
      }, function () {
        return _if_3(_isMatrix_1(_q), function () {
          return _collect_2(_transpose_1(_q), function (_each) {
            return _reduce_2(_h_2(_p, _each), _g_2);
          });
        }, function () {
          return _error_3(_f_2, "inner: q not vector or matrix", [_p, _q]);
        });
      });
    }, function () {
      return _if_3(_isMatrix_1(_p), function () {
        return _if_3(_isVector_1(_q), function () {
          return _collect_2(_p, function (_each) {
            return _reduce_2(_h_2(_each, _q), _g_2);
          });
        }, function () {
          return _if_3(_isMatrix_1(_q), function () {
            return _collect_2(_p, function (_each) {
              return _inner_4(_f_2, _each, _q, _g_2);
            });
          }, function () {
            return _error_3(_f_2, "inner: not vector or matrix", [_p, _q]);
          });
        });
      }, function () {
        return _error_3(_f_2, "inner: p not vector or matrix", [_p, _q]);
      });
    });
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzRnVuY3Rpb24uaWZUcnVlIHsKCQkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ2VxdWFsJykKCQl9OwoJCWZhbHNlCgl9",
  function (_self, _anObject) {
    _ifTrue_2(_isFunction_1(_anObject), function () {
      return _shouldNotImplement_2(_self, "equal");
    });
    return false;
  },
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isLiteral"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isSimilar", "tilde"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgPT0gYW5PYmplY3QKCX0=",
  function (_self, _anObject) {
    return _equalsSignEqualsSign_2(_self, _anObject);
  },
], [
  ["iterate"],
  ["self/1", "anObject", "anInteger"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6YW5JbnRlZ2VyIHwKCQlhbkludGVnZXIudGltZXNSZXBlYXQgewoJCQlhbk9iamVjdCA6PSBzZWxmKGFuT2JqZWN0KQoJCX07CgkJYW5PYmplY3QKCX0=",
  function (_self_1, _anObject, _anInteger) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject, _anInteger",
    );

    _timesRepeat_2(_anInteger, function () {
      return _anObject = _self_1(_anObject);
    });
    return _anObject;
  },
], [
  ["keyMap"],
  ["self/1", "operand"],
  "eyA6c2VsZi8xIDpvcGVyYW5kIHwKCQlsZXQgYW5zd2VyID0gb3BlcmFuZC5uZXc7CgkJb3BlcmFuZC5rZXlzQW5kVmFsdWVzRG8geyA6a2V5IDp2YWx1ZSB8CgkJCWFuc3dlci5pbmNsdWRlIShzZWxmKGtleSkgLT4gdmFsdWUpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self_1, _operand) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _operand",
    );

    let _answer = _new_1(_operand);
    _keysAndValuesDo_2(_operand, function (_key, _value) {
      return _includeInPlace_2(
        _answer,
        _hyphenMinusGreaterThanSign_2(_self_1(_key), _value),
      );
    });
    return _answer;
  },
], [
  ["map"],
  ["self/1", "aCollection"],
  "eyA6c2VsZi8xIDphQ29sbGVjdGlvbiB8CgkJYUNvbGxlY3Rpb24uY29sbGVjdChzZWxmLzEpCgl9",
  function (_self_1, _aCollection) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _aCollection",
    );

    return _collect_2(_aCollection, _self_1);
  },
], [
  ["map", "zipWith"],
  ["self/2", "aList", "anotherList"],
  "eyA6c2VsZi8yIDphTGlzdCA6YW5vdGhlckxpc3QgfAoJCWFMaXN0LndpdGhDb2xsZWN0KGFub3RoZXJMaXN0LCBzZWxmLzIpCgl9",
  function (_self_2, _aList, _anotherList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _aList, _anotherList",
    );

    return _withCollect_3(_aList, _anotherList, _self_2);
  },
], [
  ["map"],
  ["self/3", "aList", "anotherList", "aThirdList"],
  "eyA6c2VsZi8zIDphTGlzdCA6YW5vdGhlckxpc3QgOmFUaGlyZExpc3QgfAoJCWFMaXN0LndpdGhXaXRoQ29sbGVjdChhbm90aGVyTGlzdCwgYVRoaXJkTGlzdCwgc2VsZi8zKQoJfQ==",
  function (_self_3, _aList, _anotherList, _aThirdList) {
    sl.splArityCheck(
      _self_3,
      3,
      "Function definition: _self_3, _aList, _anotherList, _aThirdList",
    );

    return _withWithCollect_4(_aList, _anotherList, _aThirdList, _self_3);
  },
], [
  ["mapApply"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXNlbGYuYXBwbHlMaXN0KGVhY2gpCgkJfQoJfQ==",
  function (_self, _aCollection) {
    return _collect_2(_aCollection, function (_each) {
      return _applyList_2(_self, _each);
    });
  },
], [
  ["mapIndexed"],
  ["self/2", "operand"],
  "eyA6c2VsZi8yIDpvcGVyYW5kIHwKCQlvcGVyYW5kLndpdGhJbmRleENvbGxlY3Qoc2VsZi8yKQoJfQ==",
  function (_self_2, _operand) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _operand",
    );

    return _withIndexCollect_2(_operand, _self_2);
  },
], [
  ["mapThread"],
  ["self", "aMatrix"],
  "eyA6c2VsZiA6YU1hdHJpeCB8CgkJYU1hdHJpeC50cmFuc3Bvc2UuY29sbGVjdCB7IDphTGlzdCB8CgkJCXNlbGYuYXBwbHlMaXN0KGFMaXN0KQoJCX0KCX0=",
  function (_self, _aMatrix) {
    return _collect_2(_transpose_1(_aMatrix), function (_aList) {
      return _applyList_2(_self, _aList);
    });
  },
], [
  ["memoize"],
  ["self", "requireImmediate"],
  "eyA6c2VsZiA6cmVxdWlyZUltbWVkaWF0ZSB8CgkJc2VsZi5hcmd1bWVudENvdW50LmNhc2VPZigKCQkJWwoJCQkJMEwgLT4gewoJCQkJCXNlbGYubWVtb2l6ZU5pbGFyeQoJCQkJfSwKCQkJCTFMIC0+IHsKCQkJCQlzZWxmLm1lbW9pemVVbmFyeShyZXF1aXJlSW1tZWRpYXRlKQoJCQkJfSwKCQkJCTJMIC0+IHsKCQkJCQlzZWxmLm1lbW9pemVCaW5hcnkocmVxdWlyZUltbWVkaWF0ZSkKCQkJCX0KCQkJXQoJCSkKCX0=",
  function (_self, _requireImmediate) {
    return _caseOf_2(_argumentCount_1(_self), [
      _hyphenMinusGreaterThanSign_2(0n, function () {
        return _memoizeNilary_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return _memoizeUnary_2(_self, _requireImmediate);
      }),
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return _memoizeBinary_2(_self, _requireImmediate);
      }),
    ]);
  },
], [
  ["memoizeBinary"],
  ["self/2", "requireImmediate"],
  "eyA6c2VsZi8yIDpyZXF1aXJlSW1tZWRpYXRlIHwKCQlsZXQgZi8xID0geyA6eCB8CgkJCXsgOnkgfAoJCQkJc2VsZih4LCB5KQoJCQl9Lm1lbW9pemVVbmFyeShyZXF1aXJlSW1tZWRpYXRlKQoJCX0ubWVtb2l6ZVVuYXJ5KHJlcXVpcmVJbW1lZGlhdGUpOwoJCXsgOmEgOmIgfAoJCQlmKGEpLnVuYXJ5QXBwbHkoYikKCQl9Cgl9",
  function (_self_2, _requireImmediate) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _requireImmediate",
    );

    let _f_1 = _memoizeUnary_2(function (_x) {
      return _memoizeUnary_2(function (_y) {
        return _self_2(_x, _y);
      }, _requireImmediate);
    }, _requireImmediate);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return function (_a, _b) {
      return _unaryApply_2(_f_1(_a), _b);
    };
  },
], [
  ["memoizeNilary"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlsZXQgY2FjaGVkVmFsdWUgPSBuaWw7CgkJewoJCQljYWNoZWRWYWx1ZS5pZk5pbCB7CgkJCQljYWNoZWRWYWx1ZSA6PSBzZWxmKCkKCQkJfQoJCX0KCX0=",
  function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    );

    let _cachedValue = null;
    return function () {
      return _ifNil_2(_cachedValue, function () {
        return _cachedValue = _self_0();
      });
    };
  },
], [
  ["memoizeUnary"],
  ["self/1", "requireImmediate"],
  "eyA6c2VsZi8xIDpyZXF1aXJlSW1tZWRpYXRlIHwKCQlsZXQgdGFibGUgPSByZXF1aXJlSW1tZWRpYXRlLmlmIHsKCQkJTWFwKCkKCQl9IHsKCQkJRGljdGlvbmFyeSgpCgkJfTsKCQl7IDppbnB1dCB8CgkJCXRhYmxlLmF0SWZBYnNlbnQoaW5wdXQpIHsKCQkJCWxldCBhbnN3ZXIgPSBzZWxmKGlucHV0KTsKCQkJCXRhYmxlLnB1dCEoaW5wdXQsIGFuc3dlcik7CgkJCQlhbnN3ZXIKCQkJfQoJCX0KCX0=",
  function (_self_1, _requireImmediate) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _requireImmediate",
    );

    let _table = _if_3(_requireImmediate, function () {
      return _Map_0();
    }, function () {
      return _Dictionary_0();
    });
    return function (_input) {
      return _atIfAbsent_3(_table, _input, function () {
        let _answer = _self_1(_input);
        _putInPlace_3(_table, _input, _answer);
        return _answer;
      });
    };
  },
], [
  ["movingMap"],
  ["self/1", "sequence", "windowSize"],
  "eyA6c2VsZi8xIDpzZXF1ZW5jZSA6d2luZG93U2l6ZSB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCTEudG9EbyhzZXF1ZW5jZS5zaXplIC0gd2luZG93U2l6ZSArIDEpIHsgOmkgfAoJCQlhbnN3ZXIuYWRkISgKCQkJCXNlbGYoc2VxdWVuY2UuY29weUZyb21UbyhpLCBpICsgd2luZG93U2l6ZSAtIDEpKQoJCQkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self_1, _sequence, _windowSize) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _sequence, _windowSize",
    );

    let _answer = [];
    _toDo_3(
      1n,
      _plusSign_2(_hyphenMinus_2(_size_1(_sequence), _windowSize), 1n),
      function (_i) {
        return _addInPlace_2(
          _answer,
          _self_1(
            _copyFromTo_3(
              _sequence,
              _i,
              _hyphenMinus_2(_plusSign_2(_i, _windowSize), 1n),
            ),
          ),
        );
      },
    );
    return _answer;
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYudW5jaGVja2VkTmFtZTsKCQlhbnN3ZXIuYmVnaW5zV2l0aCgnXycpLmlmIHsKCQkJYW5zd2VyLmFsbEJ1dEZpcnN0LnJlcGxhY2VTdHJpbmcoJ18nLCAnLycpCgkJfSB7CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self) {
    let _answer = _uncheckedName_1(_self);
    return _if_3(_beginsWith_2(_answer, "_"), function () {
      return _replaceString_3(_allButFirst_1(_answer), "_", "/");
    }, function () {
      return _answer;
    });
  },
], [
  ["neighbourhoodMap"],
  ["aFunction/2", "x", "r"],
  "eyA6YUZ1bmN0aW9uLzIgOnggOnIgfAoJCWxldCBuID0geC5zaXplOwoJCTEudG8obikuY29sbGVjdCB7IDppIHwKCQkJbGV0IGogPSAoaSAtIHIpLm1heCgxKTsKCQkJbGV0IGsgPSAoaSArIHIpLm1pbihuKTsKCQkJYUZ1bmN0aW9uKHguY29weUZyb21UbyhqLCBrKSwgaSkKCQl9Cgl9",
  function (_aFunction_2, _x, _r) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _aFunction_2, _x, _r",
    );

    let _n = _size_1(_x);
    return _collect_2(_to_2(1n, _n), function (_i) {
      let _j = _max_2(_hyphenMinus_2(_i, _r), 1n);
      let _k = _min_2(_plusSign_2(_i, _r), _n);
      return _aFunction_2(_copyFromTo_3(_x, _j, _k), _i);
    });
  },
], [
  ["nestWhile"],
  ["self/1", "anObject", "aFunction/1"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6YUZ1bmN0aW9uLzEgfAoJCXsKCQkJYUZ1bmN0aW9uKGFuT2JqZWN0KQoJCX0ud2hpbGVUcnVlIHsKCQkJYW5PYmplY3QgOj0gc2VsZihhbk9iamVjdCkKCQl9OwoJCWFuT2JqZWN0Cgl9",
  function (_self_1, _anObject, _aFunction_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject, _aFunction_1",
    );
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self_1, _anObject, _aFunction_1",
    );

    _whileTrue_2(function () {
      return _aFunction_1(_anObject);
    }, function () {
      return _anObject = _self_1(_anObject);
    });
    return _anObject;
  },
], [
  ["operatorName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bnF1YWxpZmllZE5hbWUuc3BsT3BlcmF0b3JOYW1lVG9rZW4KCX0=",
  function (_self) {
    return _splOperatorNameToken_1(_unqualifiedName_1(_self));
  },
], [
  ["outer"],
  ["self", "aList", "anotherList"],
  "eyA6c2VsZiA6YUxpc3QgOmFub3RoZXJMaXN0IHwKCQkoc2VsZi5vdXRlcikuYmluYXJ5QXBwbHkoYUxpc3QsIGFub3RoZXJMaXN0KQoJfQ==",
  function (_self, _aList, _anotherList) {
    return _binaryApply_3(_outer_1(_self), _aList, _anotherList);
  },
], [
  ["parameterNames"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZ1bmN0aW9uKSAtPiBTdHJpbmdbXXxOaWwgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5wYXJhbWV0ZXJOYW1lTGlzdDsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.parameterNameList;
  },
], [
  ["pointwise"],
  ["f/2", "p/1", "q/1"],
  "eyA6Zi8yIDpwLzEgOnEvMSB8CgkJeyA6eCB8CgkJCWYocCh4KSwgcSh4KSkKCQl9Cgl9",
  function (_f_2, _p_1, _q_1) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _p_1, _q_1",
    );
    sl.splArityCheck(
      _p_1,
      1,
      "Function definition: _f_2, _p_1, _q_1",
    );
    sl.splArityCheck(
      _q_1,
      1,
      "Function definition: _f_2, _p_1, _q_1",
    );

    return function (_x) {
      return _f_2(_p_1(_x), _q_1(_x));
    };
  },
], [
  ["repeatForever"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQl7CgkJCXNlbGYoKTsKCQkJdHJ1ZQoJCX0ud2hpbGVUcnVlCgl9",
  function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    );

    return _whileTrue_1(function () {
      _self_0();
      return true;
    });
  },
], [
  ["repeatForeverWithBreak"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJbGV0IGJyZWFrID0geyByZXR1cm4obmlsKSB9OwoJCQl7CgkJCQlzZWxmKGJyZWFrLzApCgkJCX0ucmVwZWF0Rm9yZXZlcgoJCX0KCX0=",
  function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      let _break_0 = function () {
        return _return_1(null);
      };
      sl.splArityCheck(
        _break_0,
        0,
        "Initializer: _break_0",
      );
      return _repeatForever_1(function () {
        return _self_1(_break_0);
      });
    });
  },
], [
  ["sortFunctionToTypeCheckedCompareFunction"],
  ["sortFunction/2"],
  "eyA6c29ydEZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CS8qIChGdW5jdGlvbikgLT4gRnVuY3Rpb24gKi8KCQljb25zdCBwMSA9IF9zb3J0RnVuY3Rpb25fMjsKCQlyZXR1cm4gZnVuY3Rpb24oeCwgeSkgewoJCQljb25zdCB6ID0gcDEoeCwgeSk7CgkJCWlmIChzbC5pc0pzQm9vbGVhbih6KSkgewoJCQkJcmV0dXJuIHogPyAtMW4gOiAxbjsKCQkJfSB7CgkJCQl0aHJvdyBuZXcgRXJyb3IoJ05vbi1ib29sZWFuIHNvcnQgZnVuY3Rpb24nKTsKCQkJfQoJCX07CgkJPgoJfQ==",
  function (_sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _sortFunction_2",
    );
    const p1 = _sortFunction_2;
    return function (x, y) {
      const z = p1(x, y);
      if (sl.isJsBoolean(z)) {
        return z ? -1n : 1n;
      }
      {
        throw new Error("Non-boolean sort function");
      }
    };
  },
], [
  ["sourceCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZ1bmN0aW9uKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5zb3VyY2VDb2RlOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.sourceCode;
  },
], [
  ["table"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphTGlzdCA6YW5vdGhlckxpc3QgfAoJCQlzZWxmLzIudGFibGUoYUxpc3QsIGFub3RoZXJMaXN0KQoJCX0KCX0=",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );

    return function (_aList, _anotherList) {
      return _table_3(_self_2, _aList, _anotherList);
    };
  },
], [
  ["table"],
  ["self/1", "aList"],
  "eyA6c2VsZi8xIDphTGlzdCB8CgkJYUxpc3QuY29sbGVjdChzZWxmLzEpCgl9",
  function (_self_1, _aList) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _aList",
    );

    return _collect_2(_aList, _self_1);
  },
], [
  ["table"],
  ["self/2", "aList", "anotherList"],
  "eyA6c2VsZi8yIDphTGlzdCA6YW5vdGhlckxpc3QgfAoJCWFMaXN0LmNvbGxlY3QgeyA6aSB8CgkJCWFub3RoZXJMaXN0LmNvbGxlY3QgeyA6aiB8CgkJCQlzZWxmKGksIGopCgkJCX0KCQl9Cgl9",
  function (_self_2, _aList, _anotherList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _aList, _anotherList",
    );

    return _collect_2(_aList, function (_i) {
      return _collect_2(_anotherList, function (_j) {
        return _self_2(_i, _j);
      });
    });
  },
], [
  ["table"],
  ["self/3", "aList", "aSecondList", "aThirdList"],
  "eyA6c2VsZi8zIDphTGlzdCA6YVNlY29uZExpc3QgOmFUaGlyZExpc3QgfAoJCWFMaXN0LmNvbGxlY3QgeyA6aSB8CgkJCWFTZWNvbmRMaXN0LmNvbGxlY3QgeyA6aiB8CgkJCQlhVGhpcmRMaXN0LmNvbGxlY3QgeyA6ayB8CgkJCQkJc2VsZihpLCBqLCBrKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self_3, _aList, _aSecondList, _aThirdList) {
    sl.splArityCheck(
      _self_3,
      3,
      "Function definition: _self_3, _aList, _aSecondList, _aThirdList",
    );

    return _collect_2(_aList, function (_i) {
      return _collect_2(_aSecondList, function (_j) {
        return _collect_2(_aThirdList, function (_k) {
          return _self_3(_i, _j, _k);
        });
      });
    });
  },
], [
  ["ternaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYXJndW1lbnRDb3VudCA9IDMpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCd0ZXJuYXJ5RnVuY3Rpb246IG5vdCB0ZXJuYXJ5JykKCQl9Cgl9",
  function (_self) {
    return _if_3(_equalsSign_2(_argumentCount_1(_self), 3n), function () {
      return _self;
    }, function () {
      return _error_2(_self, "ternaryFunction: not ternary");
    });
  },
], [
  ["typeCheckedCompareFunction"],
  ["compareFunction/2"],
  "eyA6Y29tcGFyZUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CS8qIChGdW5jdGlvbikgLT4gRnVuY3Rpb24gKi8KCQljb25zdCBwMSA9IF9jb21wYXJlRnVuY3Rpb25fMjsKCQlyZXR1cm4gZnVuY3Rpb24oeCwgeSkgewoJCQljb25zdCBjID0gcDEoeCwgeSk7CgkJCWlmIChjID09PSAtMW4gfHwgYyA9PT0gMG4gfHwgYyA9PT0gMW4pIHsKCQkJCXJldHVybiBjOwoJCQl9IHsKCQkJCXRocm93IG5ldyBFcnJvcignTm9uLXRlcm5hcnkgY29tcGFyZSBmdW5jdGlvbicsIFt4LCB5LCBjXSk7CgkJCX0KCQl9OwoJCT4KCX0=",
  function (_compareFunction_2) {
    sl.splArityCheck(
      _compareFunction_2,
      2,
      "Function definition: _compareFunction_2",
    );
    const p1 = _compareFunction_2;
    return function (x, y) {
      const c = p1(x, y);
      if (c === -1n || c === 0n || c === 1n) {
        return c;
      }
      {
        throw new Error("Non-ternary compare function", [x, y, c]);
      }
    };
  },
], [
  ["unaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYXJndW1lbnRDb3VudCA9IDEpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCd1bmFyeUZ1bmN0aW9uOiBub3QgdW5hcnknKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_equalsSign_2(_argumentCount_1(_self), 1n), function () {
      return _self;
    }, function () {
      return _error_2(_self, "unaryFunction: not unary");
    });
  },
], [
  ["uncheckedApplyList"],
  ["self", "argumentsList"],
  "eyA6c2VsZiA6YXJndW1lbnRzTGlzdCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FyZ3VtZW50c0xpc3Q7CgkJcmV0dXJuIHAxLmFwcGx5KG51bGwsIHAyKTsKCQk+Cgl9",
  function (_self, _argumentsList) {
    const p1 = _self;
    const p2 = _argumentsList;
    return p1.apply(null, p2);
  },
], [
  ["uncheckedName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZ1bmN0aW9uKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5uYW1lOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.name;
  },
], [
  ["unqualifiedName"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCBfXSA9IHNlbGYubmFtZS5zdHJpbmdTcGxpdCgnLycpOwoJCXgKCX0=",
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_stringSplit_2(_name_1(_self), "/"), 2n);
    let _x = _at_2(__SplVar1, 1n);
    let __SplUnused2 = _at_2(__SplVar1, 2n);
    return _x;
  },
], [
  ["whileFalse"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQl7CgkJCXNlbGYoKQoJCX0ud2hpbGVGYWxzZSB7CgkJfQoJfQ==",
  function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    );

    return _whileFalse_2(function () {
      return _self_0();
    }, function () {
    });
  },
], [
  ["whileFalse"],
  ["self/0", "aFunction/0"],
  "eyA6c2VsZi8wIDphRnVuY3Rpb24vMCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmXzA7CgkJY29uc3QgcDIgPSBfYUZ1bmN0aW9uXzA7CgkJd2hpbGUoIXAxKCkpIHsKCQkJcDIoKTsKCQl9OwoJCT4KCQluaWwKCX0=",
  function (_self_0, _aFunction_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _aFunction_0",
    );
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self_0, _aFunction_0",
    );
    const p1 = _self_0;
    const p2 = _aFunction_0;
    while (!p1()) {
      p2();
    }
    return null;
  },
], [
  ["whileNil"],
  ["self/0", "aFunction/0"],
  "eyA6c2VsZi8wIDphRnVuY3Rpb24vMCB8CgkJewoJCQlzZWxmKCkuaXNOaWwKCQl9LndoaWxlVHJ1ZSB7CgkJCWFGdW5jdGlvbigpCgkJfQoJfQ==",
  function (_self_0, _aFunction_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _aFunction_0",
    );
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self_0, _aFunction_0",
    );

    return _whileTrue_2(function () {
      return _isNil_1(_self_0());
    }, function () {
      return _aFunction_0();
    });
  },
], [
  ["whileTrue"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQl7CgkJCXNlbGYoKQoJCX0ud2hpbGVUcnVlIHsKCQkJbmlsCgkJfQoJfQ==",
  function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    );

    return _whileTrue_2(function () {
      return _self_0();
    }, function () {
      return null;
    });
  },
], [
  ["whileTrue"],
  ["self/0", "aFunction/0"],
  "eyA6c2VsZi8wIDphRnVuY3Rpb24vMCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmXzA7CgkJY29uc3QgcDIgPSBfYUZ1bmN0aW9uXzA7CgkJd2hpbGUocDEoKSkgewoJCQlwMigpOwoJCX07CgkJPgoJCW5pbAoJfQ==",
  function (_self_0, _aFunction_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _aFunction_0",
    );
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self_0, _aFunction_0",
    );
    const p1 = _self_0;
    const p2 = _aFunction_0;
    while (p1()) {
      p2();
    }
    return null;
  },
], [
  ["withReturn"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGZfMTsKCQljb25zdCByZXR1cm5GdW5jdGlvbiA9IGZ1bmN0aW9uKHJldHVyblZhbHVlKSB7CgkJCXRocm93IHJldHVyblZhbHVlOwoJCX07CgkJdHJ5IHsKCQkJcmV0dXJuIHAxKHJldHVybkZ1bmN0aW9uKTsKCQl9IGNhdGNoIChyZXR1cm5lZFZhbHVlKSB7CgkJCWlmKHJldHVybmVkVmFsdWUgaW5zdGFuY2VvZiBFcnJvcikgewoJCQkJdGhyb3cgcmV0dXJuZWRWYWx1ZTsKCQkJfSB7CgkJCQlyZXR1cm4gcmV0dXJuZWRWYWx1ZTsKCQkJfQoJCX0KCQk+Cgl9",
  function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    );
    const p1 = _self_1;
    const returnFunction = function (returnValue) {
      throw returnValue;
    };
    try {
      return p1(returnFunction);
    } catch (returnedValue) {
      if (returnedValue instanceof Error) {
        throw returnedValue;
      }
      {
        return returnedValue;
      }
    }
  },
], [
  ["yCombinator"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQlsZXQgdSA9IHsgOmYvMSB8CgkJCXsgOngvMSB8CgkJCQlmKHgoeC8xKSkKCQkJfQoJCX07CgkJbGV0IGRlbHRhLzEgPSBpZGVudGl0eS8xLnU7CgkJeyA6aS8xIHwKCQkJc2VsZigKCQkJCXsgOnggfAoJCQkJCWxldCBoLzEgPSBpKGkvMSk7CgkJCQkJaCh4KQoJCQkJfQoJCQkpCgkJfS5kZWx0YQoJfQ==",
  function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    );

    let _u_1 = function (_f_1) {
      sl.splArityCheck(
        _f_1,
        1,
        "Function definition: _f_1",
      );

      return function (_x_1) {
        sl.splArityCheck(
          _x_1,
          1,
          "Function definition: _x_1",
        );

        return _f_1(_x_1(_x_1));
      };
    };
    sl.splArityCheck(
      _u_1,
      1,
      "Initializer: _u_1",
    );
    let _delta_1 = _u_1(_identity_1);
    sl.splArityCheck(
      _delta_1,
      1,
      "Initializer: _delta_1",
    );
    return _delta_1(function (_i_1) {
      sl.splArityCheck(
        _i_1,
        1,
        "Function definition: _i_1",
      );

      return _self_1(function (_x) {
        let _h_1 = _i_1(_i_1);
        sl.splArityCheck(
          _h_1,
          1,
          "Initializer: _h_1",
        );
        return _h_1(_x);
      });
    });
  },
]]);
_declareMethodList_3(["@Object"], "Function", [[
  ["also"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWFGdW5jdGlvbihzZWxmKTsKCQlzZWxmCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    _aFunction_1(_self);
    return _self;
  },
], [
  ["in", "with"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWFGdW5jdGlvbihzZWxmKQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _aFunction_1(_self);
  },
]]);
_declareMethodList_3(["List"], "Function", [[
  ["comap"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6b3BlcmFuZCB8CgkJCXNlbGYuY29sbGVjdCB7IDphRnVuY3Rpb24vMSB8CgkJCQlhRnVuY3Rpb24ob3BlcmFuZCkKCQkJfQoJCX0KCX0=",
  function (_self) {
    return function (_operand) {
      return _collect_2(_self, function (_aFunction_1) {
        sl.splArityCheck(
          _aFunction_1,
          1,
          "Function definition: _aFunction_1",
        );

        return _aFunction_1(_operand);
      });
    };
  },
], [
  ["comap"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jb2xsZWN0IHsgOmFGdW5jdGlvbi8xIHwKCQkJYUZ1bmN0aW9uKG9wZXJhbmQpCgkJfQoJfQ==",
  function (_self, _operand) {
    return _collect_2(_self, function (_aFunction_1) {
      sl.splArityCheck(
        _aFunction_1,
        1,
        "Function definition: _aFunction_1",
      );

      return _aFunction_1(_operand);
    });
  },
], [
  ["composeLeft"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWR1Y2UoY29tcG9zZUxlZnQvMikKCX0=",
  function (_self) {
    return _reduce_2(_self, _composeLeft_2);
  },
], [
  ["composeRight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWR1Y2UoY29tcG9zZVJpZ2h0LzIpCgl9",
  function (_self) {
    return _reduce_2(_self, _composeRight_2);
  },
]]);
_declareMethodList_3(["Function"], "Function", [[
  ["predicateAnd"],
  ["self/1", "operand/1"],
  "eyA6c2VsZi8xIDpvcGVyYW5kLzEgfAoJCXsgOmFuT2JqZWN0IHwKCQkJc2VsZihhbk9iamVjdCkgJiB7CgkJCQlvcGVyYW5kKGFuT2JqZWN0KQoJCQl9CgkJfQoJfQ==",
  function (_self_1, _operand_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _operand_1",
    );
    sl.splArityCheck(
      _operand_1,
      1,
      "Function definition: _self_1, _operand_1",
    );

    return function (_anObject) {
      return _ampersand_2(_self_1(_anObject), function () {
        return _operand_1(_anObject);
      });
    };
  },
], [
  ["predicateNot"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQl7IDphbk9iamVjdCB8CgkJCXNlbGYoYW5PYmplY3QpLm5vdAoJCX0KCX0=",
  function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    );

    return function (_anObject) {
      return _not_1(_self_1(_anObject));
    };
  },
], [
  ["predicateOr"],
  ["self/1", "operand/1"],
  "eyA6c2VsZi8xIDpvcGVyYW5kLzEgfAoJCXsgOmFuT2JqZWN0IHwKCQkJc2VsZihhbk9iamVjdCkgfCB7CgkJCQlvcGVyYW5kKGFuT2JqZWN0KQoJCQl9CgkJfQoJfQ==",
  function (_self_1, _operand_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _operand_1",
    );
    sl.splArityCheck(
      _operand_1,
      1,
      "Function definition: _self_1, _operand_1",
    );

    return function (_anObject) {
      return _verticalLine_2(_self_1(_anObject), function () {
        return _operand_1(_anObject);
      });
    };
  },
]]);
_declareMethodList_3(["List"], "Function", [[
  ["predicateAnd"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6YW5PYmplY3QgfAoJCQlzZWxmLmFsbFNhdGlzZnkgeyA6YUZ1bmN0aW9uLzEgfAoJCQkJYUZ1bmN0aW9uKGFuT2JqZWN0KQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return function (_anObject) {
      return _allSatisfy_2(_self, function (_aFunction_1) {
        sl.splArityCheck(
          _aFunction_1,
          1,
          "Function definition: _aFunction_1",
        );

        return _aFunction_1(_anObject);
      });
    };
  },
], [
  ["predicateOr"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6YW5PYmplY3QgfAoJCQlzZWxmLmFueVNhdGlzZnkgeyA6YUZ1bmN0aW9uLzEgfAoJCQkJYUZ1bmN0aW9uKGFuT2JqZWN0KQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return function (_anObject) {
      return _anySatisfy_2(_self, function (_aFunction_1) {
        sl.splArityCheck(
          _aFunction_1,
          1,
          "Function definition: _aFunction_1",
        );

        return _aFunction_1(_anObject);
      });
    };
  },
]]);
_declareMethodList_3(["Function"], "Function", [[
  ["derivative"],
  ["f/1", "n"],
  "eyA6Zi8xIDpuIHwKCQkobiA9IDApLmlmIHsKCQkJZi8xCgkJfSB7CgkJCWYvMS5uYW1lLmNhc2VPZigKCQkJCVsKCQkJCQknY29zLzEnIC0+IHsgbi5jb3NEZXJpdmF0aXZlIH0sCgkJCQkJJ2V4cC8xJyAtPiB7IGV4cC8xIH0sCgkJCQkJJ2xvZy8xJyAtPiB7CgkJCQkJCShuID0gMSkuaWYgewoJCQkJCQkJcmVjaXByb2NhbC8xCgkJCQkJCX0gewoJCQkJCQkJJ2xvZycuZXJyb3IoJ25vdCBpbXBsZW1lbnRlZCcpCgkJCQkJCX0KCQkJCQl9LAoJCQkJCSdzaW4vMScgLT4geyBuLnNpbkRlcml2YXRpdmUgfQoJCQkJXQoJCQkpCgkJfQoJfQ==",
  function (_f_1, _n) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _n",
    );

    return _if_3(_equalsSign_2(_n, 0n), function () {
      return _f_1;
    }, function () {
      return _caseOf_2(_name_1(_f_1), [
        _hyphenMinusGreaterThanSign_2("cos/1", function () {
          return _cosDerivative_1(_n);
        }),
        _hyphenMinusGreaterThanSign_2("exp/1", function () {
          return _exp_1;
        }),
        _hyphenMinusGreaterThanSign_2("log/1", function () {
          return _if_3(_equalsSign_2(_n, 1n), function () {
            return _reciprocal_1;
          }, function () {
            return _error_2("log", "not implemented");
          });
        }),
        _hyphenMinusGreaterThanSign_2("sin/1", function () {
          return _sinDerivative_1(_n);
        }),
      ]);
    });
  },
], [
  ["derivative"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZXJpdmF0aXZlKDEpCgl9",
  function (_self) {
    return _derivative_2(_self, 1n);
  },
]]);
_declareMethodList_3(["Function"], "Function", [[
  ["isStandardComparator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA9PSA9PSB8IHsKCQkJc2VsZiA9PSA9CgkJfQoJfQ==",
  function (_self) {
    return _verticalLine_2(
      _equalsSignEqualsSign_2(_self, _equalsSignEqualsSign_2),
      function () {
        return _equalsSignEqualsSign_2(_self, _equalsSign_2);
      },
    );
  },
]]);
