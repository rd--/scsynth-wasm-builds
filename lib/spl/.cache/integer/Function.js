/*  Requires: Object  */

_declareType_6("Function", true, "Function", ["@Object", "@Equal"], [], null);
_declareMethodList_3(["Function"], "Function", [[
  ["apply", "nullaryApply"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlzZWxmKCkKCX0=",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    return _self_0();
  }, ["self/0"]),
], [
  ["apply", "unaryApply"],
  ["self/1", "p1"],
  "eyA6c2VsZi8xIDpwMSB8CgkJc2VsZihwMSkKCX0=",
  sl.annotateFunction(function (_self_1, _p1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _p1",
    ); /* Statements */
    return _self_1(_p1);
  }, ["self/1", "p1"]),
], [
  ["apply", "binaryApply"],
  ["self/2", "p1", "p2"],
  "eyA6c2VsZi8yIDpwMSA6cDIgfAoJCXNlbGYocDEsIHAyKQoJfQ==",
  sl.annotateFunction(function (_self_2, _p1, _p2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _p1, _p2",
    ); /* Statements */
    return _self_2(_p1, _p2);
  }, ["self/2", "p1", "p2"]),
], [
  ["apply", "ternaryApply"],
  ["self/3", "p1", "p2", "p3"],
  "eyA6c2VsZi8zIDpwMSA6cDIgOnAzIHwKCQlzZWxmKHAxLCBwMiwgcDMpCgl9",
  sl.annotateFunction(function (_self_3, _p1, _p2, _p3) {
    sl.splArityCheck(
      _self_3,
      3,
      "Function definition: _self_3, _p1, _p2, _p3",
    ); /* Statements */
    return _self_3(_p1, _p2, _p3);
  }, ["self/3", "p1", "p2", "p3"]),
], [
  ["apply", "quaternaryApply"],
  ["self/4", "p1", "p2", "p3", "p4"],
  "eyA6c2VsZi80IDpwMSA6cDIgOnAzIDpwNCB8CgkJc2VsZihwMSwgcDIsIHAzLCBwNCkKCX0=",
  sl.annotateFunction(function (_self_4, _p1, _p2, _p3, _p4) {
    sl.splArityCheck(
      _self_4,
      4,
      "Function definition: _self_4, _p1, _p2, _p3, _p4",
    ); /* Statements */
    return _self_4(_p1, _p2, _p3, _p4);
  }, ["self/4", "p1", "p2", "p3", "p4"]),
], [
  ["apply", "quinaryApply"],
  ["self/5", "p1", "p2", "p3", "p4", "p5"],
  "eyA6c2VsZi81IDpwMSA6cDIgOnAzIDpwNCA6cDUgfAoJCXNlbGYocDEsIHAyLCBwMywgcDQsIHA1KQoJfQ==",
  sl.annotateFunction(function (_self_5, _p1, _p2, _p3, _p4, _p5) {
    sl.splArityCheck(
      _self_5,
      5,
      "Function definition: _self_5, _p1, _p2, _p3, _p4, _p5",
    ); /* Statements */
    return _self_5(_p1, _p2, _p3, _p4, _p5);
  }, ["self/5", "p1", "p2", "p3", "p4", "p5"]),
], [
  ["apply", "senaryApply"],
  ["self/5", "p1", "p2", "p3", "p4", "p5", "p6"],
  "eyA6c2VsZi81IDpwMSA6cDIgOnAzIDpwNCA6cDUgOnA2IHwKCQlzZWxmKHAxLCBwMiwgcDMsIHA0LCBwNSwgcDYpCgl9",
  sl.annotateFunction(function (_self_5, _p1, _p2, _p3, _p4, _p5, _p6) {
    sl.splArityCheck(
      _self_5,
      5,
      "Function definition: _self_5, _p1, _p2, _p3, _p4, _p5, _p6",
    ); /* Statements */
    return _self_6(_p1, _p2, _p3, _p4, _p5, _p6);
  }, ["self/5", "p1", "p2", "p3", "p4", "p5", "p6"]),
], [
  ["applyList"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCTxwcmltaXRpdmU6CgkJaWYoc2wuaXNBcnJheShfYUxpc3QpICYmIChfc2VsZi5sZW5ndGggPT09IF9hTGlzdC5sZW5ndGgpKSB7CgkJCXJldHVybiBfc2VsZiguLi4gX2FMaXN0KTsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ2FwcGx5TGlzdDogYXJndW1lbnQgaXMgbm90IGEgbGlzdCBvciBub3Qgb2YgcmVxdWlyZWQgc2l6ZScpCgl9",
  sl.annotateFunction(function (_self, _aList) {
    /* Primitive */
    if (sl.isArray(_aList) && (_self.length === _aList.length)) {
      return _self(..._aList);
    }
    /* Statements */
    return _error_2(
      _self,
      "applyList: argument is not a list or not of required size",
    );
  }, ["self", "aList"]),
], [
  ["argumentCount", "arity"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJX3NlbGYubGVuZ3RoCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.integer(
      _self.length,
    );
  }, ["self"]),
], [
  ["argumentNames"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nTGlzdCgKCQkJX3NlbGYuYXJndW1lbnROYW1lcwoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.stringList(
      _self.argumentNames,
    );
  }, ["self"]),
], [
  ["array"],
  ["aFunction", "shape"],
  "eyA6YUZ1bmN0aW9uIDpzaGFwZSB8CgkJc2hhcGUuc2l6ZS5jYXNlT2YoCgkJCVsKCQkJCTFMIC0+IHsgYUZ1bmN0aW9uLnRhYmxlKDFMLnRvKHNoYXBlWzFMXSkpIH0sCgkJCQkyTCAtPiB7IGFGdW5jdGlvbi50YWJsZSgxTC50byhzaGFwZVsxTF0pLCAxTC50byhzaGFwZVsyTF0pKSB9LAoJCQkJM0wgLT4geyBhRnVuY3Rpb24udGFibGUoMUwudG8oc2hhcGVbMUxdKSwgMUwudG8oc2hhcGVbMkxdKSwgMUwudG8oc2hhcGVbM0xdKSkgfQoJCQldCgkJKSB7CgkJCWFGdW5jdGlvbi5lcnJvcignYXJyYXk6IG5vdCB2ZWN0b3Igb3IgbWF0cml4IG9yIHZvbHVtZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_aFunction, _shape) {
    /* Statements */
    return _caseOf_3(
      _size_1(_shape),
      [
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _table_2(_aFunction, _to_2(1n, _at_2(_shape, 1n)));
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return _table_3(
              _aFunction,
              _to_2(1n, _at_2(_shape, 1n)),
              _to_2(1n, _at_2(_shape, 2n)),
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            return _table_4(
              _aFunction,
              _to_2(1n, _at_2(_shape, 1n)),
              _to_2(1n, _at_2(_shape, 2n)),
              _to_2(1n, _at_2(_shape, 3n)),
            );
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_aFunction, "array: not vector or matrix or volume");
      }, []),
    );
  }, ["aFunction", "shape"]),
], [
  ["arrayFilter"],
  ["aFunction/1", "aList", "anInteger"],
  "eyA6YUZ1bmN0aW9uLzEgOmFMaXN0IDphbkludGVnZXIgfAoJCTFMLnRvKGFMaXN0LnNpemUpLmNvbGxlY3QgeyA6aSB8CgkJCWFGdW5jdGlvbihhTGlzdC5jb3B5RnJvbVRvUGluKGkgLSBhbkludGVnZXIsIGkgKyBhbkludGVnZXIpKQoJCX0KCX0=",
  sl.annotateFunction(function (_aFunction_1, _aList, _anInteger) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _aList, _anInteger",
    ); /* Statements */
    return _collect_2(
      _to_2(1n, _size_1(_aList)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _aFunction_1(
          _copyFromToPin_3(
            _aList,
            _hyphenMinus_2(_i, _anInteger),
            _plusSign_2(_i, _anInteger),
          ),
        );
      }, ["i"]),
    );
  }, ["aFunction/1", "aList", "anInteger"]),
], [
  ["assert"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnQoc2VsZik7CgkJbmlsCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _assert_2(_self, _self);
    return null;
  }, ["self"]),
], [
  ["binaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYXJndW1lbnRDb3VudCA9IDJMKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5lcnJvcignYmluYXJ5RnVuY3Rpb246IG5vdCBiaW5hcnkgZmN1bnRpb24nKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_argumentCount_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "binaryFunction: not binary fcuntion");
      }, []),
    );
  }, ["self"]),
], [
  ["blockMap"],
  ["aFunction/1", "aList", "n", "d"],
  "eyA6YUZ1bmN0aW9uLzEgOmFMaXN0IDpuIDpkIHwKCQlsZXQgYW5zd2VyID0gW107CgkJbGV0IGluZGV4ID0gMUw7CgkJMUwudG9CeShhTGlzdC5zaXplIC0gbiArIDFMLCBkKS5jb2xsZWN0IHsgOmkgfAoJCQlhbnN3ZXIuYWRkIShhRnVuY3Rpb24oYUxpc3QuY29weUZyb21UbyhpLCBpICsgbiAtIDFMKSkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_aFunction_1, _aList, _n, _d) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _aList, _n, _d",
    ); /* Statements */
    let _answer = [];
    let _index = 1n;
    _collect_2(
      _toBy_3(1n, _plusSign_2(_hyphenMinus_2(_size_1(_aList), _n), 1n), _d),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _aFunction_1(
            _copyFromTo_3(_aList, _i, _hyphenMinus_2(_plusSign_2(_i, _n), 1n)),
          ),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["aFunction/1", "aList", "n", "d"]),
], [
  ["clip"],
  ["aFunction/1", "min", "max", "vMin", "vMax"],
  "eyA6YUZ1bmN0aW9uLzEgOm1pbiA6bWF4IDp2TWluIDp2TWF4IHwKCQl7IDp4IHwKCQkJYUZ1bmN0aW9uKHgpLmNsaXAobWluLCBtYXgsIHZNaW4sIHZNYXgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_aFunction_1, _min, _max, _vMin, _vMax) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _min, _max, _vMin, _vMax",
    ); /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _clip_5(_aFunction_1(_x), _min, _max, _vMin, _vMax);
    }, ["x"]);
  }, ["aFunction/1", "min", "max", "vMin", "vMax"]),
], [
  ["clip"],
  ["aFunction/1", "min", "max"],
  "eyA6YUZ1bmN0aW9uLzEgOm1pbiA6bWF4IHwKCQl7IDp4IHwKCQkJYUZ1bmN0aW9uKHgpLmNsaXAobWluLCBtYXgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_aFunction_1, _min, _max) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _min, _max",
    ); /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _clip_3(_aFunction_1(_x), _min, _max);
    }, ["x"]);
  }, ["aFunction/1", "min", "max"]),
], [
  ["composeLeft", "compose"],
  ["self/1", "aFunction/1"],
  "eyA6c2VsZi8xIDphRnVuY3Rpb24vMSB8CgkJeyA6YW5PYmplY3QgfAoJCQlzZWxmKGFGdW5jdGlvbihhbk9iamVjdCkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self_1, _aFunction_1) {
    sl.splArityCheck(_self_1, 1, "Function definition: _self_1, _aFunction_1");
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self_1, _aFunction_1",
    ); /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _self_1(_aFunction_1(_anObject));
    }, ["anObject"]);
  }, ["self/1", "aFunction/1"]),
], [
  ["composeRight"],
  ["self/1", "aFunction/1"],
  "eyA6c2VsZi8xIDphRnVuY3Rpb24vMSB8CgkJeyA6YW5PYmplY3QgfAoJCQlhRnVuY3Rpb24oc2VsZihhbk9iamVjdCkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self_1, _aFunction_1) {
    sl.splArityCheck(_self_1, 1, "Function definition: _self_1, _aFunction_1");
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self_1, _aFunction_1",
    ); /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _aFunction_1(_self_1(_anObject));
    }, ["anObject"]);
  }, ["self/1", "aFunction/1"]),
], [
  ["convergentSeries"],
  ["f/1", "i", "j", "k", "epsilon", "g/2"],
  "eyA6Zi8xIDppIDpqIDprIDplcHNpbG9uIDpnLzIgfAoJCWxldCByID0gZihpKTsKCQlsZXQgdSA9IEluZmluaXR5OwoJCWxldCBjID0gai5taW4oMTAwXzAwMEwpOwoJCXsKCQkJYyA+IDBMICYgewoJCQkJdSA+PSBlcHNpbG9uCgkJCX0KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCB0ID0gcjsKCQkJaSA6PSBpICsgazsKCQkJYyA6PSBjIC0gMUw7CgkJCXIgOj0gZyhyLCBmKGkpKTsKCQkJdSA6PSAociAtIHQpLmFicwoJCX07CgkJKGMgPSAwTCkuaWZUcnVlIHsKCQkJdS53YXJuaW5nKCdjb252ZXJnZW50U2VyaWVzOiBkaWQgbm90IGNvbnZlcmdlJywgW2ksIGosIGssIHIsIHVdKQoJCX07CgkJcgoJfQ==",
  sl.annotateFunction(function (_f_1, _i, _j, _k, _epsilon, _g_2) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _i, _j, _k, _epsilon, _g_2",
    );
    sl.splArityCheck(
      _g_2,
      2,
      "Function definition: _f_1, _i, _j, _k, _epsilon, _g_2",
    ); /* Statements */
    let _r = _f_1(_i);
    let _u = Infinity;
    let _c = _min_2(_j, 100000n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_c, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(_u, _epsilon);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _t = _r;
        _i = _plusSign_2(_i, _k);
        _c = _hyphenMinus_2(_c, 1n);
        _r = _g_2(_r, _f_1(_i));
        return _u = _abs_1(_hyphenMinus_2(_r, _t));
      }, []),
    );
    _ifTrue_2(
      _equalsSign_2(_c, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _warning_3(_u, "convergentSeries: did not converge", [
          _i,
          _j,
          _k,
          _r,
          _u,
        ]);
      }, []),
    );
    return _r;
  }, ["f/1", "i", "j", "k", "epsilon", "g/2"]),
], [
  ["convergentSeries"],
  ["f/1", "i"],
  "eyA6Zi8xIDppIHwKCQljb252ZXJnZW50U2VyaWVzKGYvMSwgaSwgMTAwMEwsIDFMLCAxRS0xNiwgKykKCX0=",
  sl.annotateFunction(function (_f_1, _i) {
    sl.splArityCheck(_f_1, 1, "Function definition: _f_1, _i"); /* Statements */
    return _convergentSeries_6(
      _f_1,
      _i,
      1000n,
      1n,
      _times_2(1n, _power_2(10n, -16n)),
      _plusSign_2,
    );
  }, ["f/1", "i"]),
], [
  ["cull"],
  ["self", "firstArg"],
  "eyA6c2VsZiA6Zmlyc3RBcmcgfAoJCXNlbGYuYXJndW1lbnRDb3VudC5jYXNlT2YoCgkJCVsKCQkJCTAgLT4geyBzZWxmLm51bGxhcnlBcHBseSB9LAoJCQkJMSAtPiB7IHNlbGYudW5hcnlBcHBseShmaXJzdEFyZykgfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ2N1bGw6IGsgPiAxJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _firstArg) {
    /* Statements */
    return _caseOf_3(
      _argumentCount_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            return _nullaryApply_1(_self);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _unaryApply_2(_self, _firstArg);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "cull: k > 1");
      }, []),
    );
  }, ["self", "firstArg"]),
], [
  ["cull"],
  ["self", "firstArg", "secondArg"],
  "eyA6c2VsZiA6Zmlyc3RBcmcgOnNlY29uZEFyZyB8CgkJc2VsZi5hcmd1bWVudENvdW50LmNhc2VPZigKCQkJWwoJCQkJMCAtPiB7IHNlbGYubnVsbGFyeUFwcGx5IH0sCgkJCQkxIC0+IHsgc2VsZi51bmFyeUFwcGx5KGZpcnN0QXJnKSB9LAoJCQkJMiAtPiB7IHNlbGYuYmluYXJ5QXBwbHkoZmlyc3RBcmcsIHNlY29uZEFyZykgfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ2N1bGw6IGsgPiAyJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _firstArg, _secondArg) {
    /* Statements */
    return _caseOf_3(
      _argumentCount_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            return _nullaryApply_1(_self);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _unaryApply_2(_self, _firstArg);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return _binaryApply_3(_self, _firstArg, _secondArg);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "cull: k > 2");
      }, []),
    );
  }, ["self", "firstArg", "secondArg"]),
], [
  ["cull"],
  ["self", "firstArg", "secondArg", "thirdArg"],
  "eyA6c2VsZiA6Zmlyc3RBcmcgOnNlY29uZEFyZyA6dGhpcmRBcmcgfAoJCXNlbGYuYXJndW1lbnRDb3VudC5jYXNlT2YoCgkJCVsKCQkJCTAgLT4geyBzZWxmLm51bGxhcnlBcHBseSB9LAoJCQkJMSAtPiB7IHNlbGYudW5hcnlBcHBseShmaXJzdEFyZykgfSwKCQkJCTIgLT4geyBzZWxmLmJpbmFyeUFwcGx5KGZpcnN0QXJnLCBzZWNvbmRBcmcpIH0sCgkJCQkzIC0+IHsgc2VsZi50ZXJuYXJ5QXBwbHkoZmlyc3RBcmcsIHNlY29uZEFyZywgdGhpcmRBcmcpIH0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCdjdWxsOiBrID4gMycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _firstArg, _secondArg, _thirdArg) {
    /* Statements */
    return _caseOf_3(
      _argumentCount_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            return _nullaryApply_1(_self);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _unaryApply_2(_self, _firstArg);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return _binaryApply_3(_self, _firstArg, _secondArg);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            return _ternaryApply_4(_self, _firstArg, _secondArg, _thirdArg);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "cull: k > 3");
      }, []),
    );
  }, ["self", "firstArg", "secondArg", "thirdArg"]),
], [
  ["cull"],
  ["self", "firstArg", "secondArg", "thirdArg", "fourthArg"],
  "eyA6c2VsZiA6Zmlyc3RBcmcgOnNlY29uZEFyZyA6dGhpcmRBcmcgOmZvdXJ0aEFyZyB8CgkJc2VsZi5hcmd1bWVudENvdW50LmNhc2VPZigKCQkJWwoJCQkJMCAtPiB7IHNlbGYubnVsbGFyeUFwcGx5IH0sCgkJCQkxIC0+IHsgc2VsZi51bmFyeUFwcGx5KGZpcnN0QXJnKSB9LAoJCQkJMiAtPiB7IHNlbGYuYmluYXJ5QXBwbHkoZmlyc3RBcmcsIHNlY29uZEFyZykgfSwKCQkJCTMgLT4geyBzZWxmLnRlcm5hcnlBcHBseShmaXJzdEFyZywgc2Vjb25kQXJnLCB0aGlyZEFyZykgfSwKCQkJCTQgLT4geyBzZWxmLnF1YXRlcm5hcnlBcHBseShmaXJzdEFyZywgc2Vjb25kQXJnLCB0aGlyZEFyZywgZm91cnRoQXJnKSB9CgkJCV0KCQkpIHsKCQkJc2VsZi5lcnJvcignY3VsbDogayA+IDQnKQoJCX0KCX0=",
  sl.annotateFunction(
    function (_self, _firstArg, _secondArg, _thirdArg, _fourthArg) {
      /* Statements */
      return _caseOf_3(
        _argumentCount_1(_self),
        [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              return _nullaryApply_1(_self);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              return _unaryApply_2(_self, _firstArg);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              return _binaryApply_3(_self, _firstArg, _secondArg);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            3n,
            sl.annotateFunction(function () {
              /* Statements */
              return _ternaryApply_4(_self, _firstArg, _secondArg, _thirdArg);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            4n,
            sl.annotateFunction(function () {
              /* Statements */
              return _quaternaryApply_5(
                _self,
                _firstArg,
                _secondArg,
                _thirdArg,
                _fourthArg,
              );
            }, []),
          ),
        ],
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_self, "cull: k > 4");
        }, []),
      );
    },
    ["self", "firstArg", "secondArg", "thirdArg", "fourthArg"],
  ),
], [
  ["dirichletConvolve"],
  ["f/1", "g/1"],
  "eyA6Zi8xIDpnLzEgfAoJCXsgOm4gfAoJCQluLmRpdmlzb3JTdW0geyA6ZCB8CgkJCQlmKGQpICogZyhuIC8vIGQpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_f_1, _g_1) {
    sl.splArityCheck(_f_1, 1, "Function definition: _f_1, _g_1");
    sl.splArityCheck(
      _g_1,
      1,
      "Function definition: _f_1, _g_1",
    ); /* Statements */
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _divisorSum_2(
        _n,
        sl.annotateFunction(function (_d) {
          /* Statements */
          return _asterisk_2(_f_1(_d), _g_1(_solidusSolidus_2(_n, _d)));
        }, ["d"]),
      );
    }, ["n"]);
  }, ["f/1", "g/1"]),
], [
  ["dirichletInverse"],
  ["f/1"],
  "eyA6Zi8xIHwKCQlsZXQgaS8xID0geyA6biB8CgkJCShuID0gMUwpLmlmIHsKCQkJCTFMIC8gZigxKQoJCQl9IHsKCQkJCS0xTCAvIGYoMSkgKiBuLmRpdmlzb3JzLmFsbEJ1dExhc3Quc3VtIHsgOmQgfAoJCQkJCWYobiAvLyBkKSAqIGkoZCkKCQkJCX0KCQkJfQoJCX0ubWVtb2l6ZSh0cnVlKTsKCQlpLzEKCX0=",
  sl.annotateFunction(function (_f_1) {
    sl.splArityCheck(_f_1, 1, "Function definition: _f_1"); /* Statements */
    let _i_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(1n, _f_1(1n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _solidus_2(-1n, _f_1(1n)),
              _sum_2(
                _allButLast_1(_divisors_1(_n)),
                sl.annotateFunction(function (_d) {
                  /* Statements */
                  return _asterisk_2(_f_1(_solidusSolidus_2(_n, _d)), _i_1(_d));
                }, ["d"]),
              ),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_i_1, 1, "Initializer: _i_1");
    return _i_1;
  }, ["f/1"]),
], [
  ["doWhileFalse"],
  ["self/0", "conditionFunction/0"],
  "eyA6c2VsZi8wIDpjb25kaXRpb25GdW5jdGlvbi8wIHwKCQlsZXQgYW5zd2VyID0gbmlsOwoJCXsKCQkJYW5zd2VyIDo9IHNlbGYoKTsKCQkJY29uZGl0aW9uRnVuY3Rpb24oKQoJCX0ud2hpbGVGYWxzZTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self_0, _conditionFunction_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _conditionFunction_0",
    );
    sl.splArityCheck(
      _conditionFunction_0,
      0,
      "Function definition: _self_0, _conditionFunction_0",
    ); /* Statements */
    let _answer = null;
    _whileFalse_1(sl.annotateFunction(function () {
      /* Statements */
      _answer = _self_0();
      return _conditionFunction_0();
    }, []));
    return _answer;
  }, ["self/0", "conditionFunction/0"]),
], [
  ["doWhileTrue"],
  ["self/0", "conditionFunction/0"],
  "eyA6c2VsZi8wIDpjb25kaXRpb25GdW5jdGlvbi8wIHwKCQlsZXQgYW5zd2VyID0gbmlsOwoJCXsKCQkJYW5zd2VyIDo9IHNlbGYoKTsKCQkJY29uZGl0aW9uRnVuY3Rpb24oKQoJCX0ud2hpbGVUcnVlOwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self_0, _conditionFunction_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _conditionFunction_0",
    );
    sl.splArityCheck(
      _conditionFunction_0,
      0,
      "Function definition: _self_0, _conditionFunction_0",
    ); /* Statements */
    let _answer = null;
    _whileTrue_1(sl.annotateFunction(function () {
      /* Statements */
      _answer = _self_0();
      return _conditionFunction_0();
    }, []));
    return _answer;
  }, ["self/0", "conditionFunction/0"]),
], [
  ["duplicate", "exclamationMark"],
  ["self/0", "shape"],
  "eyA6c2VsZi8wIDpzaGFwZSB8CgkJeyA6dW51c2VkIHwKCQkJc2VsZigpCgkJfS5maWxsKHNoYXBlLm5lc3QpCgl9",
  sl.annotateFunction(function (_self_0, _shape) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _shape",
    ); /* Statements */
    return _fill_2(
      sl.annotateFunction(function (_unused) {
        /* Statements */
        return _self_0();
      }, ["unused"]),
      _nest_1(_shape),
    );
  }, ["self/0", "shape"]),
], [
  ["elementwise"],
  ["self/1", "x"],
  "eyA6c2VsZi8xIDp4IHwKCQl4LmlzQXRvbSB7CgkJCXNlbGYoeCkKCQl9IHsKCQkJeC5jb2xsZWN0KHNlbGYvMSkKCQl9Cgl9",
  sl.annotateFunction(function (_self_1, _x) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _x",
    ); /* Statements */
    return _isAtom_3(
      _x,
      sl.annotateFunction(function () {
        /* Statements */
        return _self_1(_x);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_x, _self_1);
      }, []),
    );
  }, ["self/1", "x"]),
], [
  ["elementwise"],
  ["self/2", "x", "y"],
  "eyA6c2VsZi8yIDp4IDp5IHwKCQkoCgkJCXguaXNBdG9tICYgewoJCQkJeS5pc0F0b20KCQkJfQoJCSkuaWYgewoJCQlzZWxmKHgsIHkpCgkJfSB7CgkJCXgubmVzdC53aXRoQ29sbGVjdCh5Lm5lc3QpIHsgOmkgOmogfAoJCQkJc2VsZi8yLmVsZW1lbnR3aXNlKGksIGopCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self_2, _x, _y) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _x, _y",
    ); /* Statements */
    return _if_3(
      _ampersand_2(
        _isAtom_1(_x),
        sl.annotateFunction(function () {
          /* Statements */
          return _isAtom_1(_y);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _self_2(_x, _y);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _withCollect_3(
          _nest_1(_x),
          _nest_1(_y),
          sl.annotateFunction(function (_i, _j) {
            /* Statements */
            return _elementwise_3(_self_2, _i, _j);
          }, ["i", "j"]),
        );
      }, []),
    );
  }, ["self/2", "x", "y"]),
], [
  ["elementwise"],
  ["self/3", "x", "y", "z"],
  "eyA6c2VsZi8zIDp4IDp5IDp6IHwKCQkoCgkJCXguaXNBdG9tICYgewoJCQkJeS5pc0F0b20gJiB7CgkJCQkJei5pc0F0b20KCQkJCX0KCQkJfQoJCSkuaWYgewoJCQlzZWxmKHgsIHksIHopCgkJfSB7CgkJCXgubmVzdC53aXRoV2l0aENvbGxlY3QoeS5uZXN0LCB6Lm5lc3QpIHsgOmkgOmogOmsgfAoJCQkJc2VsZi8zLmVsZW1lbnR3aXNlKGksIGosIGspCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self_3, _x, _y, _z) {
    sl.splArityCheck(
      _self_3,
      3,
      "Function definition: _self_3, _x, _y, _z",
    ); /* Statements */
    return _if_3(
      _ampersand_2(
        _isAtom_1(_x),
        sl.annotateFunction(function () {
          /* Statements */
          return _ampersand_2(
            _isAtom_1(_y),
            sl.annotateFunction(function () {
              /* Statements */
              return _isAtom_1(_z);
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _self_3(_x, _y, _z);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _withWithCollect_4(
          _nest_1(_x),
          _nest_1(_y),
          _nest_1(_z),
          sl.annotateFunction(function (_i, _j, _k) {
            /* Statements */
            return _elementwise_4(_self_3, _i, _j, _k);
          }, ["i", "j", "k"]),
        );
      }, []),
    );
  }, ["self/3", "x", "y", "z"]),
], [
  ["emptySpecies"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQl7IDp1bnVzZWQgfAoJCQlzZWxmKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    return sl.annotateFunction(function (_unused) {
      /* Statements */
      return _self_0();
    }, ["unused"]);
  }, ["self/0"]),
], [
  ["ensure"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCTxwcmltaXRpdmU6CgkJbGV0IHJldHVyblZhbHVlOwoJCXRyeSB7CgkJCXJldHVyblZhbHVlID0gX3NlbGYoKTsKCQl9IGZpbmFsbHkgewoJCQlfYUZ1bmN0aW9uXzAoKTsKCQl9OwoJCXJldHVybiByZXR1cm5WYWx1ZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Primitive */
    let returnValue;
    try {
      returnValue = _self();
    } finally {
      _aFunction_0();
    }
    return returnValue;
  }, ["self", "aFunction/0"]),
], [
  ["fill"],
  ["aFunction/1", "shape"],
  "eyA6YUZ1bmN0aW9uLzEgOnNoYXBlIHwKCQlzaGFwZS5pc0VtcHR5LmlmIHsKCQkJYUZ1bmN0aW9uKDApCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBzaGFwZS5jb25zdGFudEFycmF5KG5pbCk7CgkJCXNoYXBlLnNoYXBlSW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJCWFuc3dlci5hdFBhdGhQdXQhKGluZGV4LCBhRnVuY3Rpb24oaW5kZXgpKQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_aFunction_1, _shape) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _shape",
    ); /* Statements */
    return _if_3(
      _isEmpty_1(_shape),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_1(0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _constantArray_2(_shape, null);
        _shapeIndicesDo_2(
          _shape,
          sl.annotateFunction(function (_index) {
            /* Statements */
            return _atPathPutInPlace_3(_answer, _index, _aFunction_1(_index));
          }, ["index"]),
        );
        return _answer;
      }, []),
    );
  }, ["aFunction/1", "shape"]),
], [
  ["foldList"],
  ["f/2", "y", "x"],
  "eyA6Zi8yIDp5IDp4IHwKCQl4LmZvbGRMaXN0KHksIGYvMikKCX0=",
  sl.annotateFunction(function (_f_2, _y, _x) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _y, _x",
    ); /* Statements */
    return _foldList_3(_x, _y, _f_2);
  }, ["f/2", "y", "x"]),
], [
  ["foldList"],
  ["f/2", "x"],
  "eyA6Zi8yIDp4IHwKCQl4LmFsbEJ1dEZpcnN0LmZvbGRMaXN0KHhbMV0sIGYvMikKCX0=",
  sl.annotateFunction(function (_f_2, _x) {
    sl.splArityCheck(_f_2, 2, "Function definition: _f_2, _x"); /* Statements */
    return _foldList_3(_allButFirst_1(_x), _at_2(_x, 1n), _f_2);
  }, ["f/2", "x"]),
], [
  ["foldPairList"],
  ["f/2", "y", "xList", "g/1"],
  "eyA6Zi8yIDp5IDp4TGlzdCA6Zy8xIHwKCQlsZXQgYSA9IFtdOwoJCXhMaXN0LmRvIHsgOnggfAoJCQlsZXQgciA9IGYoeSwgeCk7CgkJCWEuYWRkIShnKHIpKTsKCQkJeSA6PSByWzJdCgkJfTsKCQlhCgl9",
  sl.annotateFunction(function (_f_2, _y, _xList, _g_1) {
    sl.splArityCheck(_f_2, 2, "Function definition: _f_2, _y, _xList, _g_1");
    sl.splArityCheck(
      _g_1,
      1,
      "Function definition: _f_2, _y, _xList, _g_1",
    ); /* Statements */
    let _a = [];
    _do_2(
      _xList,
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _r = _f_2(_y, _x);
        _addInPlace_2(_a, _g_1(_r));
        return _y = _at_2(_r, 2n);
      }, ["x"]),
    );
    return _a;
  }, ["f/2", "y", "xList", "g/1"]),
], [
  ["foldPairList"],
  ["f/2", "y", "xList"],
  "eyA6Zi8yIDp5IDp4TGlzdCB8CgkJZi8yLmZvbGRQYWlyTGlzdCh5LCB4TGlzdCwgZmlyc3QvMSkKCX0=",
  sl.annotateFunction(function (_f_2, _y, _xList) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _y, _xList",
    ); /* Statements */
    return _foldPairList_4(_f_2, _y, _xList, _first_1);
  }, ["f/2", "y", "xList"]),
], [
  ["foldPairList"],
  ["f/2", "xList"],
  "eyA6Zi8yIDp4TGlzdCB8CgkJZi8yLmZvbGRQYWlyTGlzdCh4TGlzdFsxXSwgeExpc3QuYWxsQnV0Rmlyc3QpCgl9",
  sl.annotateFunction(function (_f_2, _xList) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _xList",
    ); /* Statements */
    return _foldPairList_3(_f_2, _at_2(_xList, 1n), _allButFirst_1(_xList));
  }, ["f/2", "xList"]),
], [
  ["hasError"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlsZXQgYW5zd2VyID0gZmFsc2U7CgkJc2VsZi8wLmlmRXJyb3IgeyA6dW51c2VkRXJyb3IgfAoJCQlhbnN3ZXIgOj0gdHJ1ZQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    let _answer = false;
    _ifError_2(
      _self_0,
      sl.annotateFunction(function (_unusedError) {
        /* Statements */
        return _answer = true;
      }, ["unusedError"]),
    );
    return _answer;
  }, ["self/0"]),
], [
  ["ifError"],
  ["self/0", "errorHandlerFunction/1"],
  "eyA6c2VsZi8wIDplcnJvckhhbmRsZXJGdW5jdGlvbi8xIHwKCQk8cHJpbWl0aXZlOgoJCXRyeSB7CgkJCXJldHVybiBfc2VsZl8wKCk7CgkJfSBjYXRjaCAoY2F1Z2h0VmFsdWUpIHsKCQkJaWYoY2F1Z2h0VmFsdWUgaW5zdGFuY2VvZiBFcnJvcikgewoJCQkJcmV0dXJuIF9lcnJvckhhbmRsZXJGdW5jdGlvbl8xKGNhdWdodFZhbHVlKQoJCQl9IHsKCQkJCXRocm93IGNhdWdodFZhbHVlOwoJCQl9CgkJfQoJCT4KCX0=",
  sl.annotateFunction(function (_self_0, _errorHandlerFunction_1) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _errorHandlerFunction_1",
    );
    sl.splArityCheck(
      _errorHandlerFunction_1,
      1,
      "Function definition: _self_0, _errorHandlerFunction_1",
    ); /* Primitive */
    try {
      return _self_0();
    } catch (caughtValue) {
      if (caughtValue instanceof Error) {
        return _errorHandlerFunction_1(caughtValue);
      }
      {
        throw caughtValue;
      }
    }
  }, ["self/0", "errorHandlerFunction/1"]),
], [
  ["ignoreError"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlzZWxmLzAuaWZFcnJvciB7IDp1bnVzZWRFcnJvciB8CgkJCW5pbAoJCX0KCX0=",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    return _ifError_2(
      _self_0,
      sl.annotateFunction(function (_unusedError) {
        /* Statements */
        return null;
      }, ["unusedError"]),
    );
  }, ["self/0"]),
], [
  ["inner"],
  ["f/2", "p", "q", "g/2"],
  "eyA6Zi8yIDpwIDpxIDpnLzIgfAoJCWxldCBoLzIgPSBmLzIuZTsKCQlwLmlzVmVjdG9yLmlmIHsKCQkJcS5pc1ZlY3Rvci5pZiB7CgkJCQloKHAsIHEpLnJlZHVjZShnLzIpCgkJCX0gewoJCQkJcS5pc01hdHJpeC5pZiB7CgkJCQkJcS50cmFuc3Bvc2UuY29sbGVjdCB7IDplYWNoIHwKCQkJCQkJaChwLCBlYWNoKS5yZWR1Y2UoZy8yKQoJCQkJCX0KCQkJCX0gewoJCQkJCWYvMi5lcnJvcignaW5uZXI6IHEgbm90IHZlY3RvciBvciBtYXRyaXgnLCBbcCwgcV0pCgkJCQl9CgkJCX0KCQl9IHsKCQkJcC5pc01hdHJpeC5pZiB7CgkJCQlxLmlzVmVjdG9yLmlmIHsKCQkJCQlwLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJCWgoZWFjaCwgcSkucmVkdWNlKGcvMikKCQkJCQl9CgkJCQl9IHsKCQkJCQlxLmlzTWF0cml4LmlmIHsKCQkJCQkJcC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCQkJaW5uZXIoZi8yLCBlYWNoLCBxLCBnLzIpCgkJCQkJCX0KCQkJCQl9IHsKCQkJCQkJZi8yLmVycm9yKCdpbm5lcjogbm90IHZlY3RvciBvciBtYXRyaXgnLCBbcCwgcV0pCgkJCQkJfQoJCQkJfQoJCQl9IHsKCQkJCWYvMi5lcnJvcignaW5uZXI6IHAgbm90IHZlY3RvciBvciBtYXRyaXgnLCBbcCwgcV0pCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_f_2, _p, _q, _g_2) {
    sl.splArityCheck(_f_2, 2, "Function definition: _f_2, _p, _q, _g_2");
    sl.splArityCheck(
      _g_2,
      2,
      "Function definition: _f_2, _p, _q, _g_2",
    ); /* Statements */
    let _h_2 = _e_1(_f_2);
    sl.splArityCheck(_h_2, 2, "Initializer: _h_2");
    return _if_3(
      _isVector_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isVector_1(_q),
          sl.annotateFunction(function () {
            /* Statements */
            return _reduce_2(_h_2(_p, _q), _g_2);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isMatrix_1(_q),
              sl.annotateFunction(function () {
                /* Statements */
                return _collect_2(
                  _transpose_1(_q),
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _reduce_2(_h_2(_p, _each), _g_2);
                  }, ["each"]),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_3(_f_2, "inner: q not vector or matrix", [
                  _p,
                  _q,
                ]);
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isMatrix_1(_p),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isVector_1(_q),
              sl.annotateFunction(function () {
                /* Statements */
                return _collect_2(
                  _p,
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _reduce_2(_h_2(_each, _q), _g_2);
                  }, ["each"]),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isMatrix_1(_q),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _collect_2(
                      _p,
                      sl.annotateFunction(function (_each) {
                        /* Statements */
                        return _inner_4(_f_2, _each, _q, _g_2);
                      }, ["each"]),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _error_3(_f_2, "inner: not vector or matrix", [
                      _p,
                      _q,
                    ]);
                  }, []),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_3(_f_2, "inner: p not vector or matrix", [_p, _q]);
          }, []),
        );
      }, []),
    );
  }, ["f/2", "p", "q", "g/2"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzRnVuY3Rpb24uaWZUcnVlIHsKCQkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ2VxdWFsJykKCQl9OwoJCWZhbHNlCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _ifTrue_2(
      _isFunction_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _shouldNotImplement_2(_self, "equal");
      }, []),
    );
    return false;
  }, ["self", "anObject"]),
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isLiteral"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isSimilar", "tilde"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgPT0gYW5PYmplY3QKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSignEqualsSign_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["iterate"],
  ["self/1", "anObject", "anInteger"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6YW5JbnRlZ2VyIHwKCQlhbkludGVnZXIudGltZXNSZXBlYXQgewoJCQlhbk9iamVjdCA6PSBzZWxmKGFuT2JqZWN0KQoJCX07CgkJYW5PYmplY3QKCX0=",
  sl.annotateFunction(function (_self_1, _anObject, _anInteger) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject, _anInteger",
    ); /* Statements */
    _timesRepeat_2(
      _anInteger,
      sl.annotateFunction(function () {
        /* Statements */
        return _anObject = _self_1(_anObject);
      }, []),
    );
    return _anObject;
  }, ["self/1", "anObject", "anInteger"]),
], [
  ["keyMap"],
  ["self/1", "operand"],
  "eyA6c2VsZi8xIDpvcGVyYW5kIHwKCQlsZXQgYW5zd2VyID0gb3BlcmFuZC5uZXc7CgkJb3BlcmFuZC5rZXlzQW5kVmFsdWVzRG8geyA6a2V5IDp2YWx1ZSB8CgkJCWFuc3dlci5pbmNsdWRlIShzZWxmKGtleSkgLT4gdmFsdWUpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self_1, _operand) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _operand",
    ); /* Statements */
    let _answer = _new_1(_operand);
    _keysAndValuesDo_2(
      _operand,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _includeInPlace_2(
          _answer,
          _hyphenMinusGreaterThanSign_2(_self_1(_key), _value),
        );
      }, ["key", "value"]),
    );
    return _answer;
  }, ["self/1", "operand"]),
], [
  ["map"],
  ["self/1", "aCollection"],
  "eyA6c2VsZi8xIDphQ29sbGVjdGlvbiB8CgkJYUNvbGxlY3Rpb24uY29sbGVjdChzZWxmLzEpCgl9",
  sl.annotateFunction(function (_self_1, _aCollection) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _aCollection",
    ); /* Statements */
    return _collect_2(_aCollection, _self_1);
  }, ["self/1", "aCollection"]),
], [
  ["map", "zipWith"],
  ["self/2", "aList", "anotherList"],
  "eyA6c2VsZi8yIDphTGlzdCA6YW5vdGhlckxpc3QgfAoJCWFMaXN0LndpdGhDb2xsZWN0KGFub3RoZXJMaXN0LCBzZWxmLzIpCgl9",
  sl.annotateFunction(function (_self_2, _aList, _anotherList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _aList, _anotherList",
    ); /* Statements */
    return _withCollect_3(_aList, _anotherList, _self_2);
  }, ["self/2", "aList", "anotherList"]),
], [
  ["map"],
  ["self/3", "aList", "anotherList", "aThirdList"],
  "eyA6c2VsZi8zIDphTGlzdCA6YW5vdGhlckxpc3QgOmFUaGlyZExpc3QgfAoJCWFMaXN0LndpdGhXaXRoQ29sbGVjdChhbm90aGVyTGlzdCwgYVRoaXJkTGlzdCwgc2VsZi8zKQoJfQ==",
  sl.annotateFunction(function (_self_3, _aList, _anotherList, _aThirdList) {
    sl.splArityCheck(
      _self_3,
      3,
      "Function definition: _self_3, _aList, _anotherList, _aThirdList",
    ); /* Statements */
    return _withWithCollect_4(_aList, _anotherList, _aThirdList, _self_3);
  }, ["self/3", "aList", "anotherList", "aThirdList"]),
], [
  ["mapApply"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXNlbGYuYXBwbHlMaXN0KGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _collect_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _applyList_2(_self, _each);
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
], [
  ["mapIndexed"],
  ["self/2", "operand"],
  "eyA6c2VsZi8yIDpvcGVyYW5kIHwKCQlvcGVyYW5kLndpdGhJbmRleENvbGxlY3Qoc2VsZi8yKQoJfQ==",
  sl.annotateFunction(function (_self_2, _operand) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _operand",
    ); /* Statements */
    return _withIndexCollect_2(_operand, _self_2);
  }, ["self/2", "operand"]),
], [
  ["mapThread"],
  ["self", "aMatrix"],
  "eyA6c2VsZiA6YU1hdHJpeCB8CgkJYU1hdHJpeC50cmFuc3Bvc2UuY29sbGVjdCB7IDphTGlzdCB8CgkJCXNlbGYuYXBwbHlMaXN0KGFMaXN0KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aMatrix) {
    /* Statements */
    return _collect_2(
      _transpose_1(_aMatrix),
      sl.annotateFunction(function (_aList) {
        /* Statements */
        return _applyList_2(_self, _aList);
      }, ["aList"]),
    );
  }, ["self", "aMatrix"]),
], [
  ["memoize"],
  ["self", "requireImmediate"],
  "eyA6c2VsZiA6cmVxdWlyZUltbWVkaWF0ZSB8CgkJc2VsZi5hcmd1bWVudENvdW50LmNhc2VPZigKCQkJWwoJCQkJMEwgLT4gewoJCQkJCXNlbGYubWVtb2l6ZU5pbGFyeQoJCQkJfSwKCQkJCTFMIC0+IHsKCQkJCQlzZWxmLm1lbW9pemVVbmFyeShyZXF1aXJlSW1tZWRpYXRlKQoJCQkJfSwKCQkJCTJMIC0+IHsKCQkJCQlzZWxmLm1lbW9pemVCaW5hcnkocmVxdWlyZUltbWVkaWF0ZSkKCQkJCX0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _requireImmediate) {
    /* Statements */
    return _caseOf_2(_argumentCount_1(_self), [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _memoizeNilary_1(_self);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _memoizeUnary_2(_self, _requireImmediate);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return _memoizeBinary_2(_self, _requireImmediate);
        }, []),
      ),
    ]);
  }, ["self", "requireImmediate"]),
], [
  ["memoizeBinary"],
  ["self/2", "requireImmediate"],
  "eyA6c2VsZi8yIDpyZXF1aXJlSW1tZWRpYXRlIHwKCQlsZXQgZi8xID0geyA6eCB8CgkJCXsgOnkgfAoJCQkJc2VsZih4LCB5KQoJCQl9Lm1lbW9pemVVbmFyeShyZXF1aXJlSW1tZWRpYXRlKQoJCX0ubWVtb2l6ZVVuYXJ5KHJlcXVpcmVJbW1lZGlhdGUpOwoJCXsgOmEgOmIgfAoJCQlmKGEpLnVuYXJ5QXBwbHkoYikKCQl9Cgl9",
  sl.annotateFunction(function (_self_2, _requireImmediate) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _requireImmediate",
    ); /* Statements */
    let _f_1 = _memoizeUnary_2(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _memoizeUnary_2(
          sl.annotateFunction(function (_y) {
            /* Statements */
            return _self_2(_x, _y);
          }, ["y"]),
          _requireImmediate,
        );
      }, ["x"]),
      _requireImmediate,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return sl.annotateFunction(function (_a, _b) {
      /* Statements */
      return _unaryApply_2(_f_1(_a), _b);
    }, ["a", "b"]);
  }, ["self/2", "requireImmediate"]),
], [
  ["memoizeNilary"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlsZXQgY2FjaGVkVmFsdWUgPSBuaWw7CgkJewoJCQljYWNoZWRWYWx1ZS5pZk5pbCB7CgkJCQljYWNoZWRWYWx1ZSA6PSBzZWxmKCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    let _cachedValue = null;
    return sl.annotateFunction(function () {
      /* Statements */
      return _ifNil_2(
        _cachedValue,
        sl.annotateFunction(function () {
          /* Statements */
          return _cachedValue = _self_0();
        }, []),
      );
    }, []);
  }, ["self/0"]),
], [
  ["memoizeUnary"],
  ["self/1", "requireImmediate"],
  "eyA6c2VsZi8xIDpyZXF1aXJlSW1tZWRpYXRlIHwKCQlsZXQgdGFibGUgPSByZXF1aXJlSW1tZWRpYXRlLmlmIHsKCQkJTWFwKCkKCQl9IHsKCQkJRGljdGlvbmFyeSgpCgkJfTsKCQl7IDppbnB1dCB8CgkJCXRhYmxlLmF0SWZBYnNlbnQoaW5wdXQpIHsKCQkJCWxldCBhbnN3ZXIgPSBzZWxmKGlucHV0KTsKCQkJCXRhYmxlLnB1dCEoaW5wdXQsIGFuc3dlcik7CgkJCQlhbnN3ZXIKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self_1, _requireImmediate) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _requireImmediate",
    ); /* Statements */
    let _table = _if_3(
      _requireImmediate,
      sl.annotateFunction(function () {
        /* Statements */
        return _Map_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Dictionary_0();
      }, []),
    );
    return sl.annotateFunction(function (_input) {
      /* Statements */
      return _atIfAbsent_3(
        _table,
        _input,
        sl.annotateFunction(function () {
          /* Statements */
          let _answer = _self_1(_input);
          _putInPlace_3(_table, _input, _answer);
          return _answer;
        }, []),
      );
    }, ["input"]);
  }, ["self/1", "requireImmediate"]),
], [
  ["movingMap"],
  ["self/1", "sequence", "windowSize"],
  "eyA6c2VsZi8xIDpzZXF1ZW5jZSA6d2luZG93U2l6ZSB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCTEudG9EbyhzZXF1ZW5jZS5zaXplIC0gd2luZG93U2l6ZSArIDEpIHsgOmkgfAoJCQlhbnN3ZXIuYWRkISgKCQkJCXNlbGYoc2VxdWVuY2UuY29weUZyb21UbyhpLCBpICsgd2luZG93U2l6ZSAtIDEpKQoJCQkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self_1, _sequence, _windowSize) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _sequence, _windowSize",
    ); /* Statements */
    let _answer = [];
    _toDo_3(
      1n,
      _plusSign_2(_hyphenMinus_2(_size_1(_sequence), _windowSize), 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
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
      }, ["i"]),
    );
    return _answer;
  }, ["self/1", "sequence", "windowSize"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5uYW1lCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.name,
    );
  }, ["self"]),
], [
  ["neighbourhoodMap"],
  ["aFunction/2", "x", "r"],
  "eyA6YUZ1bmN0aW9uLzIgOnggOnIgfAoJCWxldCBuID0geC5zaXplOwoJCTEudG8obikuY29sbGVjdCB7IDppIHwKCQkJbGV0IGogPSAoaSAtIHIpLm1heCgxKTsKCQkJbGV0IGsgPSAoaSArIHIpLm1pbihuKTsKCQkJYUZ1bmN0aW9uKHguY29weUZyb21UbyhqLCBrKSwgaSkKCQl9Cgl9",
  sl.annotateFunction(function (_aFunction_2, _x, _r) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _aFunction_2, _x, _r",
    ); /* Statements */
    let _n = _size_1(_x);
    return _collect_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = _max_2(_hyphenMinus_2(_i, _r), 1n);
        let _k = _min_2(_plusSign_2(_i, _r), _n);
        return _aFunction_2(_copyFromTo_3(_x, _j, _k), _i);
      }, ["i"]),
    );
  }, ["aFunction/2", "x", "r"]),
], [
  ["nestWhile"],
  ["self/1", "anObject", "aFunction/1"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6YUZ1bmN0aW9uLzEgfAoJCXsKCQkJYUZ1bmN0aW9uKGFuT2JqZWN0KQoJCX0ud2hpbGVUcnVlIHsKCQkJYW5PYmplY3QgOj0gc2VsZihhbk9iamVjdCkKCQl9OwoJCWFuT2JqZWN0Cgl9",
  sl.annotateFunction(function (_self_1, _anObject, _aFunction_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject, _aFunction_1",
    );
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self_1, _anObject, _aFunction_1",
    ); /* Statements */
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_1(_anObject);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _anObject = _self_1(_anObject);
      }, []),
    );
    return _anObject;
  }, ["self/1", "anObject", "aFunction/1"]),
], [
  ["operatorName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bnF1YWxpZmllZE5hbWUuc3BsT3BlcmF0b3JOYW1lVG9rZW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _splOperatorNameToken_1(_unqualifiedName_1(_self));
  }, ["self"]),
], [
  ["outer"],
  ["self", "aList", "anotherList"],
  "eyA6c2VsZiA6YUxpc3QgOmFub3RoZXJMaXN0IHwKCQkoc2VsZi5vdXRlcikuYmluYXJ5QXBwbHkoYUxpc3QsIGFub3RoZXJMaXN0KQoJfQ==",
  sl.annotateFunction(function (_self, _aList, _anotherList) {
    /* Statements */
    return _binaryApply_3(_outer_1(_self), _aList, _anotherList);
  }, ["self", "aList", "anotherList"]),
], [
  ["parameterNames"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlsZXQgeCA9IF9zZWxmLnBhcmFtZXRlck5hbWVzOwoJCXJldHVybiB4ID8gc2wuc3RyaW5nTGlzdCh4KSA6IHNsLm5pbChudWxsKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    let x = _self.parameterNames;
    return x ? sl.stringList(x) : sl.nil(null);
  }, ["self"]),
], [
  ["pointwise"],
  ["f/2", "p/1", "q/1"],
  "eyA6Zi8yIDpwLzEgOnEvMSB8CgkJeyA6eCB8CgkJCWYocCh4KSwgcSh4KSkKCQl9Cgl9",
  sl.annotateFunction(function (_f_2, _p_1, _q_1) {
    sl.splArityCheck(_f_2, 2, "Function definition: _f_2, _p_1, _q_1");
    sl.splArityCheck(_p_1, 1, "Function definition: _f_2, _p_1, _q_1");
    sl.splArityCheck(
      _q_1,
      1,
      "Function definition: _f_2, _p_1, _q_1",
    ); /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _f_2(_p_1(_x), _q_1(_x));
    }, ["x"]);
  }, ["f/2", "p/1", "q/1"]),
], [
  ["repeatForever"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQl7CgkJCXNlbGYoKTsKCQkJdHJ1ZQoJCX0ud2hpbGVUcnVlCgl9",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    return _whileTrue_1(sl.annotateFunction(function () {
      /* Statements */
      _self_0();
      return true;
    }, []));
  }, ["self/0"]),
], [
  ["repeatForeverWithBreak"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJbGV0IGJyZWFrID0geyByZXR1cm4obmlsKSB9OwoJCQl7CgkJCQlzZWxmKGJyZWFrLzApCgkJCX0ucmVwZWF0Rm9yZXZlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    ); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _break_0 = sl.annotateFunction(function () {
        /* Statements */
        return _return_1(null);
      }, []);
      sl.splArityCheck(_break_0, 0, "Initializer: _break_0");
      return _repeatForever_1(sl.annotateFunction(function () {
        /* Statements */
        return _self_1(_break_0);
      }, []));
    }, ["return/1"]));
  }, ["self/1"]),
], [
  ["sortFunctionToTypeCheckedCompareFunction"],
  ["sortFunction/2"],
  "eyA6c29ydEZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIGZ1bmN0aW9uKHAsIHEpIHsKCQkJY29uc3QgYyA9IF9zb3J0RnVuY3Rpb25fMihwLCBxKTsKCQkJaWYgKHR5cGVvZiBjID09PSAnYm9vbGVhbicpIHsKCQkJCXJldHVybiBzbC5pbnRlZ2VyKGMgPyAtMW4gOiAxbik7CgkJCX0gewoJCQkJdGhyb3cgbmV3IEVycm9yKCdOb24tYm9vbGVhbiBzb3J0IGZ1bmN0aW9uJyk7CgkJCX0KCQl9OwoJCT4KCX0=",
  sl.annotateFunction(function (_sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _sortFunction_2",
    ); /* Primitive */
    return function (p, q) {
      const c = _sortFunction_2(p, q);
      if (typeof c === "boolean") {
        return sl.integer(c ? -1n : 1n);
      }
      {
        throw new Error("Non-boolean sort function");
      }
    };
  }, ["sortFunction/2"]),
], [
  ["sourceCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5zb3VyY2VDb2RlCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.sourceCode,
    );
  }, ["self"]),
], [
  ["table"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphTGlzdCA6YW5vdGhlckxpc3QgfAoJCQlzZWxmLzIudGFibGUoYUxpc3QsIGFub3RoZXJMaXN0KQoJCX0KCX0=",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Statements */
    return sl.annotateFunction(function (_aList, _anotherList) {
      /* Statements */
      return _table_3(_self_2, _aList, _anotherList);
    }, ["aList", "anotherList"]);
  }, ["self/2"]),
], [
  ["table"],
  ["self/1", "aList"],
  "eyA6c2VsZi8xIDphTGlzdCB8CgkJYUxpc3QuY29sbGVjdChzZWxmLzEpCgl9",
  sl.annotateFunction(function (_self_1, _aList) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _aList",
    ); /* Statements */
    return _collect_2(_aList, _self_1);
  }, ["self/1", "aList"]),
], [
  ["table"],
  ["self/2", "aList", "anotherList"],
  "eyA6c2VsZi8yIDphTGlzdCA6YW5vdGhlckxpc3QgfAoJCWFMaXN0LmNvbGxlY3QgeyA6aSB8CgkJCWFub3RoZXJMaXN0LmNvbGxlY3QgeyA6aiB8CgkJCQlzZWxmKGksIGopCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self_2, _aList, _anotherList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _aList, _anotherList",
    ); /* Statements */
    return _collect_2(
      _aList,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _collect_2(
          _anotherList,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _self_2(_i, _j);
          }, ["j"]),
        );
      }, ["i"]),
    );
  }, ["self/2", "aList", "anotherList"]),
], [
  ["table"],
  ["self/3", "aList", "aSecondList", "aThirdList"],
  "eyA6c2VsZi8zIDphTGlzdCA6YVNlY29uZExpc3QgOmFUaGlyZExpc3QgfAoJCWFMaXN0LmNvbGxlY3QgeyA6aSB8CgkJCWFTZWNvbmRMaXN0LmNvbGxlY3QgeyA6aiB8CgkJCQlhVGhpcmRMaXN0LmNvbGxlY3QgeyA6ayB8CgkJCQkJc2VsZihpLCBqLCBrKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self_3, _aList, _aSecondList, _aThirdList) {
    sl.splArityCheck(
      _self_3,
      3,
      "Function definition: _self_3, _aList, _aSecondList, _aThirdList",
    ); /* Statements */
    return _collect_2(
      _aList,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _collect_2(
          _aSecondList,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _collect_2(
              _aThirdList,
              sl.annotateFunction(function (_k) {
                /* Statements */
                return _self_3(_i, _j, _k);
              }, ["k"]),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
  }, ["self/3", "aList", "aSecondList", "aThirdList"]),
], [
  ["ternaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYXJndW1lbnRDb3VudCA9IDMpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCd0ZXJuYXJ5RnVuY3Rpb246IG5vdCB0ZXJuYXJ5JykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_argumentCount_1(_self), 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "ternaryFunction: not ternary");
      }, []),
    );
  }, ["self"]),
], [
  ["typeCheckedCompareFunction"],
  ["compareFunction/2"],
  "eyA6Y29tcGFyZUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIGZ1bmN0aW9uKHAsIHEpIHsKCQkJY29uc3QgYyA9IF9jb21wYXJlRnVuY3Rpb25fMihwLCBxKTsKCQkJaWYgKGMgPT09IC0xbiB8fCBjID09PSAwbiB8fCBjID09PSAxbikgewoJCQkJcmV0dXJuIHNsLmludGVnZXIoYyk7CgkJCX0gewoJCQkJdGhyb3cgbmV3IEVycm9yKCdOb24tdGVybmFyeSBjb21wYXJlIGZ1bmN0aW9uJywgW3AsIHEsIGNdKTsKCQkJfQoJCX07CgkJPgoJfQ==",
  sl.annotateFunction(function (_compareFunction_2) {
    sl.splArityCheck(
      _compareFunction_2,
      2,
      "Function definition: _compareFunction_2",
    ); /* Primitive */
    return function (p, q) {
      const c = _compareFunction_2(p, q);
      if (c === -1n || c === 0n || c === 1n) {
        return sl.integer(c);
      }
      {
        throw new Error("Non-ternary compare function", [p, q, c]);
      }
    };
  }, ["compareFunction/2"]),
], [
  ["unaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYXJndW1lbnRDb3VudCA9IDEpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCd1bmFyeUZ1bmN0aW9uOiBub3QgdW5hcnknKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_argumentCount_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "unaryFunction: not unary");
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedApplyList"],
  ["self", "argumentsList"],
  "eyA6c2VsZiA6YXJndW1lbnRzTGlzdCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYXBwbHkobnVsbCwgX2FyZ3VtZW50c0xpc3QpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _argumentsList) {
    /* Primitive */
    return _self.apply(null, _argumentsList);
  }, ["self", "argumentsList"]),
], [
  ["unqualifiedName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5uYW1lLnNwbGl0KCcvJylbMF0KCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.name.split("/")[0],
    );
  }, ["self"]),
], [
  ["whileFalse"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQl7CgkJCXNlbGYoKQoJCX0ud2hpbGVGYWxzZSB7CgkJfQoJfQ==",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    return _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _self_0();
      }, []),
      sl.annotateFunction(function () {
      }, []),
    );
  }, ["self/0"]),
], [
  ["whileFalse"],
  ["self/0", "aFunction/0"],
  "eyA6c2VsZi8wIDphRnVuY3Rpb24vMCB8CgkJPHByaW1pdGl2ZToKCQl3aGlsZSghX3NlbGZfMCgpKSB7CgkJCV9hRnVuY3Rpb25fMCgpOwoJCX07CgkJPgoJCW5pbAoJfQ==",
  sl.annotateFunction(function (_self_0, _aFunction_0) {
    sl.splArityCheck(_self_0, 0, "Function definition: _self_0, _aFunction_0");
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self_0, _aFunction_0",
    ); /* Primitive */
    while (!_self_0()) {
      _aFunction_0();
    }
    /* Statements */
    return null;
  }, ["self/0", "aFunction/0"]),
], [
  ["whileNil"],
  ["self/0", "aFunction/0"],
  "eyA6c2VsZi8wIDphRnVuY3Rpb24vMCB8CgkJewoJCQlzZWxmKCkuaXNOaWwKCQl9LndoaWxlVHJ1ZSB7CgkJCWFGdW5jdGlvbigpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self_0, _aFunction_0) {
    sl.splArityCheck(_self_0, 0, "Function definition: _self_0, _aFunction_0");
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self_0, _aFunction_0",
    ); /* Statements */
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isNil_1(_self_0());
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_0();
      }, []),
    );
  }, ["self/0", "aFunction/0"]),
], [
  ["whileTrue"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQl7CgkJCXNlbGYoKQoJCX0ud2hpbGVUcnVlIHsKCQkJbmlsCgkJfQoJfQ==",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _self_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self/0"]),
], [
  ["whileTrue"],
  ["self/0", "aFunction/0"],
  "eyA6c2VsZi8wIDphRnVuY3Rpb24vMCB8CgkJPHByaW1pdGl2ZToKCQl3aGlsZShfc2VsZl8wKCkpIHsKCQkJX2FGdW5jdGlvbl8wKCk7CgkJfTsKCQk+CgkJbmlsCgl9",
  sl.annotateFunction(function (_self_0, _aFunction_0) {
    sl.splArityCheck(_self_0, 0, "Function definition: _self_0, _aFunction_0");
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self_0, _aFunction_0",
    ); /* Primitive */
    while (_self_0()) {
      _aFunction_0();
    }
    /* Statements */
    return null;
  }, ["self/0", "aFunction/0"]),
], [
  ["withReturn"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHJldHVybkZ1bmN0aW9uID0gZnVuY3Rpb24ocmV0dXJuVmFsdWUpIHsKCQkJdGhyb3cgcmV0dXJuVmFsdWU7CgkJfTsKCQl0cnkgewoJCQlyZXR1cm4gX3NlbGZfMShyZXR1cm5GdW5jdGlvbik7CgkJfSBjYXRjaCAocmV0dXJuZWRWYWx1ZSkgewoJCQlpZihyZXR1cm5lZFZhbHVlIGluc3RhbmNlb2YgRXJyb3IpIHsKCQkJCXRocm93IHJldHVybmVkVmFsdWU7CgkJCX0gewoJCQkJcmV0dXJuIHJldHVybmVkVmFsdWU7CgkJCX0KCQl9CgkJPgoJfQ==",
  sl.annotateFunction(function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    ); /* Primitive */
    const returnFunction = function (returnValue) {
      throw returnValue;
    };
    try {
      return _self_1(returnFunction);
    } catch (returnedValue) {
      if (returnedValue instanceof Error) {
        throw returnedValue;
      }
      {
        return returnedValue;
      }
    }
  }, ["self/1"]),
], [
  ["yCombinator"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQlsZXQgdSA9IHsgOmYvMSB8CgkJCXsgOngvMSB8CgkJCQlmKHgoeC8xKSkKCQkJfQoJCX07CgkJbGV0IGRlbHRhLzEgPSBpZGVudGl0eS8xLnU7CgkJeyA6aS8xIHwKCQkJc2VsZigKCQkJCXsgOnggfAoJCQkJCWxldCBoLzEgPSBpKGkvMSk7CgkJCQkJaCh4KQoJCQkJfQoJCQkpCgkJfS5kZWx0YQoJfQ==",
  sl.annotateFunction(function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    ); /* Statements */
    let _u_1 = sl.annotateFunction(function (_f_1) {
      sl.splArityCheck(_f_1, 1, "Function definition: _f_1"); /* Statements */
      return sl.annotateFunction(function (_x_1) {
        sl.splArityCheck(_x_1, 1, "Function definition: _x_1"); /* Statements */
        return _f_1(_x_1(_x_1));
      }, ["x/1"]);
    }, ["f/1"]);
    sl.splArityCheck(_u_1, 1, "Initializer: _u_1");
    let _delta_1 = _u_1(_identity_1);
    sl.splArityCheck(_delta_1, 1, "Initializer: _delta_1");
    return _delta_1(sl.annotateFunction(function (_i_1) {
      sl.splArityCheck(_i_1, 1, "Function definition: _i_1"); /* Statements */
      return _self_1(sl.annotateFunction(function (_x) {
        /* Statements */
        let _h_1 = _i_1(_i_1);
        sl.splArityCheck(_h_1, 1, "Initializer: _h_1");
        return _h_1(_x);
      }, ["x"]));
    }, ["i/1"]));
  }, ["self/1"]),
]]);
_declareMethodList_3(["@Object"], "Function", [[
  ["also"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWFGdW5jdGlvbihzZWxmKTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    _aFunction_1(_self);
    return _self;
  }, ["self", "aFunction/1"]),
], [
  ["in", "with"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWFGdW5jdGlvbihzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _aFunction_1(_self);
  }, ["self", "aFunction/1"]),
]]);
_declareMethodList_3(["List"], "Function", [[
  ["comap"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6b3BlcmFuZCB8CgkJCXNlbGYuY29sbGVjdCB7IDphRnVuY3Rpb24vMSB8CgkJCQlhRnVuY3Rpb24ob3BlcmFuZCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_operand) {
      /* Statements */
      return _collect_2(
        _self,
        sl.annotateFunction(function (_aFunction_1) {
          sl.splArityCheck(
            _aFunction_1,
            1,
            "Function definition: _aFunction_1",
          ); /* Statements */
          return _aFunction_1(_operand);
        }, ["aFunction/1"]),
      );
    }, ["operand"]);
  }, ["self"]),
], [
  ["comap"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jb2xsZWN0IHsgOmFGdW5jdGlvbi8xIHwKCQkJYUZ1bmN0aW9uKG9wZXJhbmQpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_aFunction_1) {
        sl.splArityCheck(
          _aFunction_1,
          1,
          "Function definition: _aFunction_1",
        ); /* Statements */
        return _aFunction_1(_operand);
      }, ["aFunction/1"]),
    );
  }, ["self", "operand"]),
], [
  ["composeLeft"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWR1Y2UoY29tcG9zZUxlZnQvMikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reduce_2(_self, _composeLeft_2);
  }, ["self"]),
], [
  ["composeRight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWR1Y2UoY29tcG9zZVJpZ2h0LzIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reduce_2(_self, _composeRight_2);
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "Function", [[
  ["predicateAnd"],
  ["self/1", "operand/1"],
  "eyA6c2VsZi8xIDpvcGVyYW5kLzEgfAoJCXsgOmFuT2JqZWN0IHwKCQkJc2VsZihhbk9iamVjdCkgJiB7CgkJCQlvcGVyYW5kKGFuT2JqZWN0KQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self_1, _operand_1) {
    sl.splArityCheck(_self_1, 1, "Function definition: _self_1, _operand_1");
    sl.splArityCheck(
      _operand_1,
      1,
      "Function definition: _self_1, _operand_1",
    ); /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _ampersand_2(
        _self_1(_anObject),
        sl.annotateFunction(function () {
          /* Statements */
          return _operand_1(_anObject);
        }, []),
      );
    }, ["anObject"]);
  }, ["self/1", "operand/1"]),
], [
  ["predicateNot"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQl7IDphbk9iamVjdCB8CgkJCXNlbGYoYW5PYmplY3QpLm5vdAoJCX0KCX0=",
  sl.annotateFunction(function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    ); /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _not_1(_self_1(_anObject));
    }, ["anObject"]);
  }, ["self/1"]),
], [
  ["predicateOr"],
  ["self/1", "operand/1"],
  "eyA6c2VsZi8xIDpvcGVyYW5kLzEgfAoJCXsgOmFuT2JqZWN0IHwKCQkJc2VsZihhbk9iamVjdCkgfCB7CgkJCQlvcGVyYW5kKGFuT2JqZWN0KQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self_1, _operand_1) {
    sl.splArityCheck(_self_1, 1, "Function definition: _self_1, _operand_1");
    sl.splArityCheck(
      _operand_1,
      1,
      "Function definition: _self_1, _operand_1",
    ); /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _verticalLine_2(
        _self_1(_anObject),
        sl.annotateFunction(function () {
          /* Statements */
          return _operand_1(_anObject);
        }, []),
      );
    }, ["anObject"]);
  }, ["self/1", "operand/1"]),
]]);
_declareMethodList_3(["List"], "Function", [[
  ["predicateAnd"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6YW5PYmplY3QgfAoJCQlzZWxmLmFsbFNhdGlzZnkgeyA6YUZ1bmN0aW9uLzEgfAoJCQkJYUZ1bmN0aW9uKGFuT2JqZWN0KQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _allSatisfy_2(
        _self,
        sl.annotateFunction(function (_aFunction_1) {
          sl.splArityCheck(
            _aFunction_1,
            1,
            "Function definition: _aFunction_1",
          ); /* Statements */
          return _aFunction_1(_anObject);
        }, ["aFunction/1"]),
      );
    }, ["anObject"]);
  }, ["self"]),
], [
  ["predicateOr"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6YW5PYmplY3QgfAoJCQlzZWxmLmFueVNhdGlzZnkgeyA6YUZ1bmN0aW9uLzEgfAoJCQkJYUZ1bmN0aW9uKGFuT2JqZWN0KQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _anySatisfy_2(
        _self,
        sl.annotateFunction(function (_aFunction_1) {
          sl.splArityCheck(
            _aFunction_1,
            1,
            "Function definition: _aFunction_1",
          ); /* Statements */
          return _aFunction_1(_anObject);
        }, ["aFunction/1"]),
      );
    }, ["anObject"]);
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "Function", [[
  ["derivative"],
  ["f/1", "n"],
  "eyA6Zi8xIDpuIHwKCQkobiA9IDApLmlmIHsKCQkJZi8xCgkJfSB7CgkJCWYvMS5uYW1lLmNhc2VPZigKCQkJCVsKCQkJCQknY29zLzEnIC0+IHsgbi5jb3NEZXJpdmF0aXZlIH0sCgkJCQkJJ2V4cC8xJyAtPiB7IGV4cC8xIH0sCgkJCQkJJ2xvZy8xJyAtPiB7CgkJCQkJCShuID0gMSkuaWYgewoJCQkJCQkJcmVjaXByb2NhbC8xCgkJCQkJCX0gewoJCQkJCQkJJ2xvZycuZXJyb3IoJ25vdCBpbXBsZW1lbnRlZCcpCgkJCQkJCX0KCQkJCQl9LAoJCQkJCSdzaW4vMScgLT4geyBuLnNpbkRlcml2YXRpdmUgfQoJCQkJXQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_f_1, _n) {
    sl.splArityCheck(_f_1, 1, "Function definition: _f_1, _n"); /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _f_1;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_2(_name_1(_f_1), [
          _hyphenMinusGreaterThanSign_2(
            "cos/1",
            sl.annotateFunction(function () {
              /* Statements */
              return _cosDerivative_1(_n);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "exp/1",
            sl.annotateFunction(function () {
              /* Statements */
              return _exp_1;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "log/1",
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _equalsSign_2(_n, 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _reciprocal_1;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _error_2("log", "not implemented");
                }, []),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "sin/1",
            sl.annotateFunction(function () {
              /* Statements */
              return _sinDerivative_1(_n);
            }, []),
          ),
        ]);
      }, []),
    );
  }, ["f/1", "n"]),
], [
  ["derivative"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZXJpdmF0aXZlKDEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _derivative_2(_self, 1n);
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "Function", [[
  ["isStandardComparator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA9PSA9PSB8IHsKCQkJc2VsZiA9PSA9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _equalsSignEqualsSign_2(_self, _equalsSignEqualsSign_2),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSignEqualsSign_2(_self, _equalsSign_2);
      }, []),
    );
  }, ["self"]),
]]);
