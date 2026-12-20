/*  Requires: Float Fraction Integer List  */

_declareType_6(
  "Interval",
  false,
  "Interval",
  ["@Object", "@Store", "@Equal", "@Compare", "@Number"],
  ["min", "max"],
  "@Number",
);
_declareMethodList_3(["Interval"], "Interval", [[
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYubWluID49IDApLmlmIHsKCQkJc2VsZgoJCX0gewoJCQkoc2VsZi5tYXggPD0gMCkuaWYgewoJCQkJc2VsZi5uZWdhdGUKCQkJfSB7CgkJCQlJbnRlcnZhbCgwLCBzZWxmLm1pbi5uZWdhdGUubWF4KHNlbGYubWF4KSkKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _if_3(_greaterThanSignEqualsSign_2(_min_1(_self), 0n), function () {
      return _self;
    }, function () {
      return _if_3(_lessThanSignEqualsSign_2(_max_1(_self), 0n), function () {
        return _negate_1(_self);
      }, function () {
        return _Interval_2(0n, _max_2(_negate_1(_min_1(_self)), _max_1(_self)));
      });
    });
  },
], [
  ["adaptToNumberAndApply", "adaptToIntegerAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihJbnRlcnZhbChvcGVyYW5kLCBvcGVyYW5kKSwgc2VsZikKCX0=",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _aFunction_2(_Interval_2(_operand, _operand), _self);
  },
], [
  ["between"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1pbiA9IHNlbGYubWluOwoJCWxldCBtYXggPSBzZWxmLm1heDsKCQl7IDp4IHwKCQkJeC5pc0JldHdlZW4obWluLCBtYXgpCgkJfQoJfQ==",
  function (_self) {
    let _min = _min_1(_self);
    let _max = _max_1(_self);
    return function (_x) {
      return _isBetween_3(_x, _min, _max);
    };
  },
], [
  ["center", "midpoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYubWluICsgc2VsZi5tYXgpIC8gMgoJfQ==",
  function (_self) {
    return _solidus_2(_plusSign_2(_min_1(_self), _max_1(_self)), 2n);
  },
], [
  ["checkInterval"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYubWluID4gc2VsZi5tYXgpLmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3IoJ2NoZWNrSW50ZXJ2YWw6IG1pbiA+IG1heCcpCgkJfTsKCQlzZWxmCgl9",
  function (_self) {
    _ifTrue_2(_greaterThanSign_2(_min_1(_self), _max_1(_self)), function () {
      return _error_2(_self, "checkInterval: min > max");
    });
    return _self;
  },
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saXRlcmFsUHJpbnRTdHJpbmdVc2luZyhjb25jaXNlUHJpbnRTdHJpbmcvMSkKCX0=",
  function (_self) {
    return _literalPrintStringUsing_2(_self, _concisePrintString_1);
  },
], [
  ["discretize"],
  ["self", "size", "aFunction/1"],
  "eyA6c2VsZiA6c2l6ZSA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZGlzY3JldGl6ZShzaXplKS5jb2xsZWN0KGFGdW5jdGlvbi8xKQoJfQ==",
  function (_self, _size, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _size, _aFunction_1",
    );

    return _collect_2(_discretize_2(_self, _size), _aFunction_1);
  },
], [
  ["discretize"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJbGV0IHN0YXJ0ID0gc2VsZi5taW47CgkJbGV0IHN0b3AgPSBzZWxmLm1heDsKCQlsZXQgc3RlcCA9IChzdG9wIC0gc3RhcnQpIC8gKHNpemUgLSAxTCk7CgkJRmluaXRlUmFuZ2Uoc3RhcnQsIHN0b3AsIHN0ZXAsIHNpemUpCgl9",
  function (_self, _size) {
    let _start = _min_1(_self);
    let _stop = _max_1(_self);
    let _step = _solidus_2(
      _hyphenMinus_2(_stop, _start),
      _hyphenMinus_2(_size, 1n),
    );
    return _FiniteRange_4(_start, _stop, _step, _size);
  },
], [
  ["divide", "solidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZiAqIG9wZXJhbmQucmVjaXByb2NhbAoJfQ==",
  function (_self, _operand) {
    return _asterisk_2(_self, _reciprocal_1(_operand));
  },
], [
  ["findDivisions"],
  ["self", "dx", "n"],
  "eyA6c2VsZiA6ZHggOm4gfAoJCWxldCBzdGVwID0gKChzZWxmLm1heCAtIHNlbGYubWluKSAvIChuICsgMUwpKS5yb3VuZFVwKGR4KTsKCQlsZXQgbmV4dCA9IHNlbGYubWluLnJvdW5kRG93bihkeCk7CgkJbGV0IGFuc3dlciA9IFtuZXh0XTsKCQl7CgkJCW5leHQgPCBzZWxmLm1heAoJCX0ud2hpbGVUcnVlIHsKCQkJbmV4dCA6PSBuZXh0ICsgc3RlcDsKCQkJYW5zd2VyLmFkZCEobmV4dCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _dx, _n) {
    let _step = _roundUp_2(
      _solidus_2(
        _hyphenMinus_2(_max_1(_self), _min_1(_self)),
        _plusSign_2(_n, 1n),
      ),
      _dx,
    );
    let _next = _roundDown_2(_min_1(_self), _dx);
    let _answer = [_next];
    _whileTrue_2(function () {
      return _lessThanSign_2(_next, _max_1(_self));
    }, function () {
      _next = _plusSign_2(_next, _step);
      return _addInPlace_2(_answer, _next);
    });
    return _answer;
  },
], [
  ["findDivisions"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IG1pbiA9IHNlbGYubWluOwoJCWxldCBtYXggPSBzZWxmLm1heDsKCQlsZXQgcmFuZ2UgPSAobWF4IC0gbWluKS5uaWNlTnVtYmVyQWJvdmU7CgkJbGV0IHN0ZXAgPSAocmFuZ2UgLyBuKS5uaWNlTnVtYmVyTmVhcjsKCQlsZXQgc3RhcnQgPSAobWluIC8gc3RlcCkuZmxvb3IgKiBzdGVwOwoJCWxldCBlbmQgPSAobWF4IC8gc3RlcCkuY2VpbGluZyAqIHN0ZXA7CgkJUmFuZ2Uoc3RhcnQsIGVuZCwgc3RlcCkKCX0=",
  function (_self, _n) {
    let _min = _min_1(_self);
    let _max = _max_1(_self);
    let _range = _niceNumberAbove_1(_hyphenMinus_2(_max, _min));
    let _step = _niceNumberNear_1(_solidus_2(_range, _n));
    let _start = _asterisk_2(_floor_1(_solidus_2(_min, _step)), _step);
    let _end = _asterisk_2(_ceiling_1(_solidus_2(_max, _step)), _step);
    return _Range_3(_start, _end, _step);
  },
], [
  ["includes"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0JldHdlZW4oc2VsZi5taW4sIHNlbGYubWF4KQoJfQ==",
  function (_self, _operand) {
    return _isBetween_3(_operand, _min_1(_self), _max_1(_self));
  },
], [
  ["intersection"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVydmFsLmlmIHsKCQkJc2VsZi5pc0Rpc2pvaW50KG9wZXJhbmQpLmlmIHsKCQkJCSdJbnRlcnZhbD4+aW50ZXJzZWN0aW9uOiBkaXNqb2ludCBJbnRlcnZhbHMnLmVycm9yCgkJCX0gewoJCQkJSW50ZXJ2YWwoCgkJCQkJc2VsZi5taW4ubWF4KG9wZXJhbmQubWluKSwKCQkJCQlzZWxmLm1heC5taW4ob3BlcmFuZC5tYXgpCgkJCQkpCgkJCX0KCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvSW50ZXJ2YWxBbmRBcHBseShzZWxmLCBpbnRlcnNlY3Rpb24vMikKCQl9Cgl9",
  function (_self, _operand) {
    return _if_3(_isInterval_1(_operand), function () {
      return _if_3(_isDisjoint_2(_self, _operand), function () {
        return _error_1("Interval>>intersection: disjoint Intervals");
      }, function () {
        return _Interval_2(
          _max_2(_min_1(_self), _min_1(_operand)),
          _min_2(_max_1(_self), _max_1(_operand)),
        );
      });
    }, function () {
      return _adaptToIntervalAndApply_3(_operand, _self, _intersection_2);
    });
  },
], [
  ["isBetween"],
  ["self", "min", "max"],
  "eyA6c2VsZiA6bWluIDptYXggfAoJCW1pbiA8PSBzZWxmLm1pbiAmIHsKCQkJc2VsZi5tYXggPD0gbWF4CgkJfQoJfQ==",
  function (_self, _min, _max) {
    return _ampersand_2(
      _lessThanSignEqualsSign_2(_min, _min_1(_self)),
      function () {
        return _lessThanSignEqualsSign_2(_max_1(_self), _max);
      },
    );
  },
], [
  ["isCloseBy"],
  ["self", "anInterval", "epsilon"],
  "eyA6c2VsZiA6YW5JbnRlcnZhbCA6ZXBzaWxvbiB8CgkJc2VsZi5taW4uaXNDbG9zZUJ5KGFuSW50ZXJ2YWwubWluLCBlcHNpbG9uKSAmIHsKCQkJc2VsZi5tYXguaXNDbG9zZUJ5KGFuSW50ZXJ2YWwubWF4LCBlcHNpbG9uKQoJCX0KCX0=",
  function (_self, _anInterval, _epsilon) {
    return _ampersand_2(
      _isCloseBy_3(_min_1(_self), _min_1(_anInterval), _epsilon),
      function () {
        return _isCloseBy_3(_max_1(_self), _max_1(_anInterval), _epsilon);
      },
    );
  },
], [
  ["isDegenerate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5taW4gPSBzZWxmLm1heAoJfQ==",
  function (_self) {
    return _equalsSign_2(_min_1(_self), _max_1(_self));
  },
], [
  ["isDisjoint"],
  ["self", "anInterval"],
  "eyA6c2VsZiA6YW5JbnRlcnZhbCB8CgkJc2VsZi5tYXggPCBhbkludGVydmFsLm1pbiB8IHsKCQkJYW5JbnRlcnZhbC5tYXggPCBzZWxmLm1pbgoJCX0KCX0=",
  function (_self, _anInterval) {
    return _verticalLine_2(
      _lessThanSign_2(_max_1(_self), _min_1(_anInterval)),
      function () {
        return _lessThanSign_2(_max_1(_anInterval), _min_1(_self));
      },
    );
  },
], [
  ["isEqualBy"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCW9wZXJhbmQuaXNJbnRlcnZhbCAmIHsKCQkJYUZ1bmN0aW9uKHNlbGYubWluLCBvcGVyYW5kLm1pbikgJiB7CgkJCQlhRnVuY3Rpb24oc2VsZi5tYXgsIG9wZXJhbmQubWF4KQoJCQl9CgkJfQoJfQ==",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _ampersand_2(_isInterval_1(_operand), function () {
      return _ampersand_2(
        _aFunction_2(_min_1(_self), _min_1(_operand)),
        function () {
          return _aFunction_2(_max_1(_self), _max_1(_operand));
        },
      );
    });
  },
], [
  ["isIntersecting"],
  ["self", "anInterval"],
  "eyA6c2VsZiA6YW5JbnRlcnZhbCB8CgkJc2VsZi5tYXggPiBhbkludGVydmFsLm1pbiB8IHsKCQkJYW5JbnRlcnZhbC5tYXggPiBzZWxmLm1pbgoJCX0KCX0=",
  function (_self, _anInterval) {
    return _verticalLine_2(
      _greaterThanSign_2(_max_1(_self), _min_1(_anInterval)),
      function () {
        return _greaterThanSign_2(_max_1(_anInterval), _min_1(_self));
      },
    );
  },
], [
  ["isLess", "lessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVydmFsLmlmIHsKCQkJaXNMZXNzKHNlbGYubWF4LCBvcGVyYW5kLm1pbikKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvSW50ZXJ2YWxBbmRBcHBseShzZWxmLCBpc0xlc3MvMikKCQl9Cgl9",
  function (_self, _operand) {
    return _if_3(_isInterval_1(_operand), function () {
      return _isLess_2(_max_1(_self), _min_1(_operand));
    }, function () {
      return _adaptToIntervalAndApply_3(_operand, _self, _isLess_2);
    });
  },
], [
  ["literalPrintStringUsing"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCScoJSAtLSAlKScuZm9ybWF0KAoJCQlbCgkJCQlhRnVuY3Rpb24oc2VsZi5taW4pLAoJCQkJYUZ1bmN0aW9uKHNlbGYubWF4KQoJCQldCgkJKQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _format_2("(% -- %)", [
      _aFunction_1(_min_1(_self)),
      _aFunction_1(_max_1(_self)),
    ]);
  },
], [
  ["lowerBound", "infimum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5taW4KCX0=",
  function (_self) {
    return _min_1(_self);
  },
], [
  ["median", "mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYubWluICsgc2VsZi5tYXgpIC8gMgoJfQ==",
  function (_self) {
    return _solidus_2(_plusSign_2(_min_1(_self), _max_1(_self)), 2n);
  },
], [
  ["minimumMaximum", "endPoints", "minMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYubWluLCBzZWxmLm1heF0KCX0=",
  function (_self) {
    return [_min_1(_self), _max_1(_self)];
  },
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi56ZXJvIC0gc2VsZgoJfQ==",
  function (_self) {
    return _hyphenMinus_2(_zero_1(_self), _self);
  },
], [
  ["one"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9uZSA9IHNlbGYubWluLm9uZTsKCQlJbnRlcnZhbChvbmUsIG9uZSkKCX0=",
  function (_self) {
    let _one = _one_1(_min_1(_self));
    return _Interval_2(_one, _one);
  },
], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVydmFsLmlmIHsKCQkJSW50ZXJ2YWwoCgkJCQlzZWxmLm1pbiArIG9wZXJhbmQubWluLAoJCQkJc2VsZi5tYXggKyBvcGVyYW5kLm1heAoJCQkpCgkJfSB7CgkJCW9wZXJhbmQuYWRhcHRUb0ludGVydmFsQW5kQXBwbHkoc2VsZiwgKykKCQl9Cgl9",
  function (_self, _operand) {
    return _if_3(_isInterval_1(_operand), function () {
      return _Interval_2(
        _plusSign_2(_min_1(_self), _min_1(_operand)),
        _plusSign_2(_max_1(_self), _max_1(_operand)),
      );
    }, function () {
      return _adaptToIntervalAndApply_3(_operand, _self, _plusSign_2);
    });
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saXRlcmFsUHJpbnRTdHJpbmdVc2luZyhwcmludFN0cmluZy8xKQoJfQ==",
  function (_self) {
    return _literalPrintStringUsing_2(_self, _printString_1);
  },
], [
  ["radius"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYubWF4IC0gc2VsZi5taW4pLmFicyAvIDIKCX0=",
  function (_self) {
    return _solidus_2(_abs_1(_hyphenMinus_2(_max_1(_self), _min_1(_self))), 2n);
  },
], [
  ["randomElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm5leHRSYW5kb21GbG9hdChzZWxmLm1pbiwgc2VsZi5tYXgpCgl9",
  function (_self) {
    return _nextRandomFloat_3(_system, _min_1(_self), _max_1(_self));
  },
], [
  ["square"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYgKiBzZWxmOwoJCShhbnN3ZXIubWluIDwgMCkuaWZUcnVlIHsKCQkJYW5zd2VyLm1pbiA6PSAwCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = _asterisk_2(_self, _self);
    _ifTrue_2(_lessThanSign_2(_min_1(_answer), 0n), function () {
      return _minMutateInPlace_2(_answer, 0n);
    });
    return _answer;
  },
], [
  ["subdivide"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5kaXNjcmV0aXplKG4gKyAxKQoJfQ==",
  function (_self, _n) {
    return _discretize_2(_self, _plusSign_2(_n, 1n));
  },
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVydmFsLmlmIHsKCQkJSW50ZXJ2YWwoCgkJCQlzZWxmLm1pbiAtIG9wZXJhbmQubWluLAoJCQkJc2VsZi5tYXggLSBvcGVyYW5kLm1heAoJCQkpCgkJfSB7CgkJCW9wZXJhbmQuYWRhcHRUb0ludGVydmFsQW5kQXBwbHkoc2VsZiwgLSkKCQl9Cgl9",
  function (_self, _operand) {
    return _if_3(_isInterval_1(_operand), function () {
      return _Interval_2(
        _hyphenMinus_2(_min_1(_self), _min_1(_operand)),
        _hyphenMinus_2(_max_1(_self), _max_1(_operand)),
      );
    }, function () {
      return _adaptToIntervalAndApply_3(_operand, _self, _hyphenMinus_2);
    });
  },
], [
  ["times", "asterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVydmFsLmlmIHsKCQkJbGV0IHByb2R1Y3RzID0gKFtzZWxmLm1pbiwgc2VsZi5tYXhdICoub3V0ZXIgW29wZXJhbmQubWluLCBvcGVyYW5kLm1heF0pLmZsYXR0ZW47CgkJCUludGVydmFsKHByb2R1Y3RzLm1pbiwgcHJvZHVjdHMubWF4KQoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9JbnRlcnZhbEFuZEFwcGx5KHNlbGYsICopCgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isInterval_1(_operand), function () {
      let _products = _flatten_1(
        _binaryApply_3(_outer_1(_asterisk_2), [_min_1(_self), _max_1(_self)], [
          _min_1(_operand),
          _max_1(_operand),
        ]),
      );
      return _Interval_2(_min_1(_products), _max_1(_products));
    }, function () {
      return _adaptToIntervalAndApply_3(_operand, _self, _asterisk_2);
    });
  },
], [
  ["union"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVydmFsLmlmIHsKCQkJc2VsZi5pc0Rpc2pvaW50KG9wZXJhbmQpLmlmIHsKCQkJCSdJbnRlcnZhbD4+dW5pb246IGRpc2pvaW50IEludGVydmFscycuZXJyb3IKCQkJfSB7CgkJCQlJbnRlcnZhbCgKCQkJCQlzZWxmLm1pbi5taW4ob3BlcmFuZC5taW4pLAoJCQkJCXNlbGYubWF4Lm1heChvcGVyYW5kLm1heCkKCQkJCSkKCQkJfQoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9JbnRlcnZhbEFuZEFwcGx5KHNlbGYsIHVuaW9uLzIpCgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isInterval_1(_operand), function () {
      return _if_3(_isDisjoint_2(_self, _operand), function () {
        return _error_1("Interval>>union: disjoint Intervals");
      }, function () {
        return _Interval_2(
          _min_2(_min_1(_self), _min_1(_operand)),
          _max_2(_max_1(_self), _max_1(_operand)),
        );
      });
    }, function () {
      return _adaptToIntervalAndApply_3(_operand, _self, _union_2);
    });
  },
], [
  ["upperBound", "supremum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXgKCX0=",
  function (_self) {
    return _max_1(_self);
  },
], [
  ["width", "range"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXggLSBzZWxmLm1pbgoJfQ==",
  function (_self) {
    return _hyphenMinus_2(_max_1(_self), _min_1(_self));
  },
], [
  ["zero"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHplcm8gPSBzZWxmLnplcm87CgkJSW50ZXJ2YWwoemVybywgemVybykKCX0=",
  function (_self) {
    let _zero = _zero_1(_self);
    return _Interval_2(_zero, _zero);
  },
]]);
_declareMethodList_3(["Float"], "Interval", [[
  ["Interval", "hyphenMinusHyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0Zsb2F0LmlmIHsKCQkJdW5jaGVja2VkSW50ZXJ2YWwoc2VsZiwgb3BlcmFuZCkuY2hlY2tJbnRlcnZhbAoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBJbnRlcnZhbC8yKQoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isFloat_1(_operand), function () {
      return _checkInterval_1(_uncheckedInterval_2(_self, _operand));
    }, function () {
      return _adaptToNumberAndApply_3(_operand, _self, _Interval_2);
    });
  },
]]);
_declareMethodList_3(["Fraction"], "Interval", [[
  ["Interval", "hyphenMinusHyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ZyYWN0aW9uLmlmIHsKCQkJdW5jaGVja2VkSW50ZXJ2YWwoc2VsZiwgb3BlcmFuZCkuY2hlY2tJbnRlcnZhbAoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9GcmFjdGlvbkFuZEFwcGx5KHNlbGYsIEludGVydmFsLzIpCgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isFraction_1(_operand), function () {
      return _checkInterval_1(_uncheckedInterval_2(_self, _operand));
    }, function () {
      return _adaptToFractionAndApply_3(_operand, _self, _Interval_2);
    });
  },
]]);
_declareMethodList_3(["Integer"], "Interval", [[
  ["Interval", "hyphenMinusHyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQl1bmNoZWNrZWRJbnRlcnZhbChzZWxmLCBvcGVyYW5kKS5jaGVja0ludGVydmFsCgkJfSB7CgkJCW9wZXJhbmQuYWRhcHRUb0ludGVnZXJBbmRBcHBseShzZWxmLCBJbnRlcnZhbC8yKQoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isInteger_1(_operand), function () {
      return _checkInterval_1(_uncheckedInterval_2(_self, _operand));
    }, function () {
      return _adaptToIntegerAndApply_3(_operand, _self, _Interval_2);
    });
  },
]]);
_declareMethodList_3(["Float", "Fraction", "Integer"], "Interval", [[
  ["adaptToIntervalAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihvcGVyYW5kLCBJbnRlcnZhbChzZWxmLCBzZWxmKSkKCX0=",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _aFunction_2(_operand, _Interval_2(_self, _self));
  },
], [
  ["centeredInterval"],
  ["center", "range"],
  "eyA6Y2VudGVyIDpyYW5nZSB8CgkJSW50ZXJ2YWwoY2VudGVyIC0gcmFuZ2UsIGNlbnRlciArIHJhbmdlKQoJfQ==",
  function (_center, _range) {
    return _Interval_2(
      _hyphenMinus_2(_center, _range),
      _plusSign_2(_center, _range),
    );
  },
], [
  ["numberToInterval"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZXJ2YWwoc2VsZiwgc2VsZikKCX0=",
  function (_self) {
    return _Interval_2(_self, _self);
  },
]]);
_declareMethodList_3(["List"], "Interval", [[
  ["Interval"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHNlbGYsIEludGVydmFsLzIpCgl9",
  function (_self, _operand) {
    return _adaptToCollectionAndApply_3(_operand, _self, _Interval_2);
  },
], [
  ["centeredInterval"],
  ["center", "range"],
  "eyA6Y2VudGVyIDpyYW5nZSB8CgkJcmFuZ2UuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShjZW50ZXIsIGNlbnRlcmVkSW50ZXJ2YWwvMikKCX0=",
  function (_center, _range) {
    return _adaptToCollectionAndApply_3(_range, _center, _centeredInterval_2);
  },
], [
  ["intervalOrComplexInterval", "hyphenMinusHyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHNlbGYsIC0tKQoJfQ==",
  function (_self, _operand) {
    return _adaptToCollectionAndApply_3(
      _operand,
      _self,
      _hyphenMinusHyphenMinus_2,
    );
  },
]]);
