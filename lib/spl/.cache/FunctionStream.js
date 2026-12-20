/*  Requires: Iterator Stream  */

_declareType_6(
  "FunctionStream",
  false,
  "FunctionStream",
  ["@Object", "@Do", "@Iterator", "@Collection", "@Stream"],
  ["onNext", "onReset", "nextItem"],
  "Function",
);
_declareMethodList_3(["FunctionStream"], "FunctionStream", [[
  ["next"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYucGVlazsKCQlhbnN3ZXIuaWZOb3ROaWwgewoJCQlzZWxmLm5leHRJdGVtIDo9IG5pbAoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = _peek_1(_self);
    _ifNotNil_2(_answer, function () {
      return _nextItemMutateInPlace_2(_self, null);
    });
    return _answer;
  },
], [
  ["peek"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uZXh0SXRlbS5pZk5pbCB7CgkJCWxldCBmLzAgPSBzZWxmLm9uTmV4dDsKCQkJc2VsZi5uZXh0SXRlbSA6PSBmKCkKCQl9Cgl9",
  function (_self) {
    return _ifNil_2(_nextItem_1(_self), function () {
      let _f_0 = _onNext_1(_self);
      sl.splArityCheck(
        _f_0,
        0,
        "Initializer: _f_0",
      );
      return _nextItemMutateInPlace_2(_self, _f_0());
    });
  },
], [
  ["resetInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYvMCA9IHNlbGYub25SZXNldDsKCQlmKCk7CgkJc2VsZi5uZXh0SXRlbSA6PSBuaWw7CgkJMAoJfQ==",
  function (_self) {
    let _f_0 = _onReset_1(_self);
    sl.splArityCheck(
      _f_0,
      0,
      "Initializer: _f_0",
    );
    _f_0();
    _nextItemMutateInPlace_2(_self, null);
    return 0n;
  },
]]);
_declareMethodList_3(["Function"], "FunctionStream", [[
  ["FunctionStream"],
  ["onNext", "onReset"],
  "eyA6b25OZXh0IDpvblJlc2V0IHwKCQl1bmNoZWNrZWRGdW5jdGlvblN0cmVhbShvbk5leHQsIG9uUmVzZXQsIG5pbCkKCX0=",
  function (_onNext, _onReset) {
    return _uncheckedFunctionStream_3(_onNext, _onReset, null);
  },
], [
  ["fixedPoint"],
  ["self/1", "anObject"],
  "eyA6c2VsZi8xIDphbk9iamVjdCB8CgkJc2VsZi8xLmZpeGVkUG9pbnQoYW5PYmplY3QsIH4pCgl9",
  function (_self_1, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject",
    );

    return _fixedPoint_3(_self_1, _anObject, _tilde_2);
  },
], [
  ["fixedPoint"],
  ["self/1", "anObject", "aFunction/2"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYvMS5maXhlZFBvaW50TGlzdChhbk9iamVjdCwgYUZ1bmN0aW9uLzIpLmxhc3QKCX0=",
  function (_self_1, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject, _aFunction_2",
    );
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self_1, _anObject, _aFunction_2",
    );

    return _last_1(_fixedPointList_3(_self_1, _anObject, _aFunction_2));
  },
], [
  ["fixedPointList"],
  ["self/1", "anObject"],
  "eyA6c2VsZi8xIDphbk9iamVjdCB8CgkJc2VsZi8xLmZpeGVkUG9pbnRMaXN0KGFuT2JqZWN0LCB+KQoJfQ==",
  function (_self_1, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject",
    );

    return _fixedPointList_3(_self_1, _anObject, _tilde_2);
  },
], [
  ["fixedPointList"],
  ["self/1", "anObject", "aFunction/2"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6YUZ1bmN0aW9uLzIgfAoJCWxldCBwcmV2aW91cyA9IG5pbDsKCQlzZWxmLzEuaXRlcmF0ZShhbk9iamVjdCkubmV4dFVudGlsIHsgOmVhY2ggfAoJCQlsZXQgY29udGludWUgPSBwcmV2aW91cy5pc05vdE5pbCAmIHsKCQkJCWFGdW5jdGlvbihwcmV2aW91cywgZWFjaCkKCQkJfTsKCQkJcHJldmlvdXMgOj0gZWFjaDsKCQkJY29udGludWUKCQl9Cgl9",
  function (_self_1, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject, _aFunction_2",
    );
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self_1, _anObject, _aFunction_2",
    );

    let _previous = null;
    return _nextUntil_2(_iterate_2(_self_1, _anObject), function (_each) {
      let _continue = _ampersand_2(_isNotNil_1(_previous), function () {
        return _aFunction_2(_previous, _each);
      });
      _previous = _each;
      return _continue;
    });
  },
], [
  ["iterate"],
  ["self/1", "anObject"],
  "eyA6c2VsZi8xIDphbk9iamVjdCB8CgkJbGV0IHN0YXRlID0geyBhbk9iamVjdCB9OwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IG5leHRJdGVtID0gc3RhdGUoKTsKCQkJc3RhdGUvMCA6PSB7IHNlbGYobmV4dEl0ZW0pIH07CgkJCW5leHRJdGVtCgkJfSB7CgkJCXN0YXRlLzAgOj0geyBhbk9iamVjdCB9CgkJfQoJfQ==",
  function (_self_1, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject",
    );

    let _state_0 = function () {
      return _anObject;
    };
    sl.splArityCheck(
      _state_0,
      0,
      "Initializer: _state_0",
    );
    return _FunctionStream_2(function () {
      let _nextItem = _state_0();
      _state_0 = function () {
        return _self_1(_nextItem);
      };
      return _nextItem;
    }, function () {
      return _state_0 = function () {
        return _anObject;
      };
    });
  },
], [
  ["nestList"],
  ["self/1", "anObject", "count"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6Y291bnQgfAoJCXNlbGYvMS5pdGVyYXRlKGFuT2JqZWN0KS5uZXh0KGNvdW50ICsgMSkKCX0=",
  function (_self_1, _anObject, _count) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject, _count",
    );

    return _next_2(_iterate_2(_self_1, _anObject), _plusSign_2(_count, 1n));
  },
], [
  ["nestListDistinct"],
  ["self/1", "anObject"],
  "eyA6c2VsZi8xIDphbk9iamVjdCB8CgkJbGV0IG5leHRJdGVtID0gYW5PYmplY3Q7CgkJbGV0IGFuc3dlciA9IFtdOwoJCXsKCQkJYW5zd2VyLmFkZCEobmV4dEl0ZW0pOwoJCQluZXh0SXRlbSA6PSBzZWxmKG5leHRJdGVtKQoJCX0uZG9XaGlsZVRydWUgewoJCQlhbnN3ZXIuaW5jbHVkZXMobmV4dEl0ZW0pLm5vdAoJCX07CgkJW2Fuc3dlciwgbmV4dEl0ZW1dCgl9",
  function (_self_1, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject",
    );

    let _nextItem = _anObject;
    let _answer = [];
    _doWhileTrue_2(function () {
      _addInPlace_2(_answer, _nextItem);
      return _nextItem = _self_1(_nextItem);
    }, function () {
      return _not_1(_includes_2(_answer, _nextItem));
    });
    return [_answer, _nextItem];
  },
], [
  ["nestWhileList"],
  ["self/1", "anObject", "aFunction/1"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYvMS5pdGVyYXRlKGFuT2JqZWN0KS5uZXh0V2hpbGUoYUZ1bmN0aW9uLzEpCgl9",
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

    return _nextWhile_2(_iterate_2(_self_1, _anObject), _aFunction_1);
  },
]]);
_declareMethodList_3(["@Stream"], "FunctionStream", [[
  ["adaptToNumberAndApply"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKGFOdW1iZXIsIGVhY2gpCgkJfQoJfQ==",
  function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    );

    return _collect_2(_self, function (_each) {
      return _aFunction_2(_aNumber, _each);
    });
  },
], [
  ["adaptToStreamAndApply"],
  ["self", "aStream", "aFunction/2"],
  "eyA6c2VsZiA6YVN0cmVhbSA6YUZ1bmN0aW9uLzIgfAoJCWxldCBpc0F0RW5kID0gZmFsc2U7CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlpc0F0RW5kLmlmIHsKCQkJCW5pbAoJCQl9IHsKCQkJCWxldCBwID0gc2VsZi5uZXh0OwoJCQkJbGV0IHEgPSBhU3RyZWFtLm5leHQ7CgkJCQkocC5pc05pbCB8IHsKCQkJCQlxLmlzTmlsCgkJCQl9KS5pZiB7CgkJCQkJaXNBdEVuZCA6PSB0cnVlOwoJCQkJCW5pbAoJCQkJfSB7CgkJCQkJYUZ1bmN0aW9uKHAsIHEpCgkJCQl9CgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCE7CgkJCWFTdHJlYW0ucmVzZXQhOwoJCQlpc0F0RW5kIDo9IGZhbHNlCgkJfQoJfQ==",
  function (_self, _aStream, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aStream, _aFunction_2",
    );

    let _isAtEnd = false;
    return _FunctionStream_2(function () {
      return _if_3(_isAtEnd, function () {
        return null;
      }, function () {
        let _p = _next_1(_self);
        let _q = _next_1(_aStream);
        return _if_3(
          _verticalLine_2(_isNil_1(_p), function () {
            return _isNil_1(_q);
          }),
          function () {
            _isAtEnd = true;
            return null;
          },
          function () {
            return _aFunction_2(_p, _q);
          },
        );
      });
    }, function () {
      _resetInPlace_1(_self);
      _resetInPlace_1(_aStream);
      return _isAtEnd = false;
    });
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IG5leHRJdGVtID0gc2VsZi5uZXh0OwoJCQluZXh0SXRlbS5pc05pbC5pZiB7CgkJCQluaWwKCQkJfSB7CgkJCQlhRnVuY3Rpb24obmV4dEl0ZW0pCgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCEKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _FunctionStream_2(function () {
      let _nextItem = _next_1(_self);
      return _if_3(_isNil_1(_nextItem), function () {
        return null;
      }, function () {
        return _aFunction_1(_nextItem);
      });
    }, function () {
      return _resetInPlace_1(_self);
    });
  },
], [
  ["concatenation", "plusSignPlusSign"],
  ["self", "aStream"],
  "eyA6c2VsZiA6YVN0cmVhbSB8CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlzZWxmLmlzQXRFbmQuaWYgewoJCQkJYVN0cmVhbS5uZXh0CgkJCX0gewoJCQkJc2VsZi5uZXh0CgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCE7CgkJCWFTdHJlYW0ucmVzZXQhCgkJfQoJfQ==",
  function (_self, _aStream) {
    return _FunctionStream_2(function () {
      return _if_3(_isAtEnd_1(_self), function () {
        return _next_1(_aStream);
      }, function () {
        return _next_1(_self);
      });
    }, function () {
      _resetInPlace_1(_self);
      return _resetInPlace_1(_aStream);
    });
  },
], [
  ["cycle"],
  ["self"],
  "eyA6c2VsZiB8CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlzZWxmLmlzQXRFbmQuaWZUcnVlIHsKCQkJCXNlbGYucmVzZXQhCgkJCX07CgkJCXNlbGYubmV4dAoJCX0gewoJCQlzZWxmLnJlc2V0IQoJCX0KCX0=",
  function (_self) {
    return _FunctionStream_2(function () {
      _ifTrue_2(_isAtEnd_1(_self), function () {
        return _resetInPlace_1(_self);
      });
      return _next_1(_self);
    }, function () {
      return _resetInPlace_1(_self);
    });
  },
], [
  ["divide", "solidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCAvKQoJfQ==",
  function (_self, _anObject) {
    return _adaptToStreamAndApply_3(_anObject, _self, _solidus_2);
  },
], [
  ["drop"],
  ["input", "count"],
  "eyA6aW5wdXQgOmNvdW50IHwKCQlpbnB1dC5uZXh0KGNvdW50KTsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCWlucHV0Lm5leHQKCQl9IHsKCQkJaW5wdXQucmVzZXQhOwoJCQlpbnB1dC5uZXh0KGNvdW50KQoJCX0KCX0=",
  function (_input, _count) {
    _next_2(_input, _count);
    return _FunctionStream_2(function () {
      return _next_1(_input);
    }, function () {
      _resetInPlace_1(_input);
      return _next_2(_input, _count);
    });
  },
], [
  ["duplicateEach"],
  ["input", "repeats"],
  "eyA6aW5wdXQgOnJlcGVhdHMgfAoJCWxldCByZW1haW4gPSAxOwoJCWxldCBuZXh0SXRlbSA9IG5pbDsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCXJlbWFpbiA6PSByZW1haW4gLSAxOwoJCQkocmVtYWluIDw9IDApLmlmVHJ1ZSB7CgkJCQlyZW1haW4gOj0gcmVwZWF0cy5uZXh0OwoJCQkJbmV4dEl0ZW0gOj0gaW5wdXQubmV4dAoJCQl9OwoJCQluZXh0SXRlbQoJCX0gewoJCQlpbnB1dC5yZXNldCE7CgkJCXJlcGVhdHMucmVzZXQhOwoJCQlyZW1haW4gOj0gMQoJCX0KCX0=",
  function (_input, _repeats) {
    let _remain = 1n;
    let _nextItem = null;
    return _FunctionStream_2(function () {
      _remain = _hyphenMinus_2(_remain, 1n);
      _ifTrue_2(_lessThanSignEqualsSign_2(_remain, 0n), function () {
        _remain = _next_1(_repeats);
        return _nextItem = _next_1(_input);
      });
      return _nextItem;
    }, function () {
      _resetInPlace_1(_input);
      _resetInPlace_1(_repeats);
      return _remain = 1n;
    });
  },
], [
  ["enumerate"],
  ["input"],
  "eyA6aW5wdXQgfAoJCWxldCBuZXh0SW5kZXggPSAxOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IGl0ZW0gPSBpbnB1dC5uZXh0OwoJCQlpdGVtLmlzTmlsLmlmIHsKCQkJCW5pbAoJCQl9IHsKCQkJCWxldCBpbmRleCA9IG5leHRJbmRleDsKCQkJCW5leHRJbmRleCA6PSBuZXh0SW5kZXggKyAxOwoJCQkJW2luZGV4LCBpdGVtXQoJCQl9CgkJfSB7CgkJCWlucHV0LnJlc2V0ITsKCQkJbmV4dEluZGV4IDo9IDEKCQl9Cgl9",
  function (_input) {
    let _nextIndex = 1n;
    return _FunctionStream_2(function () {
      let _item = _next_1(_input);
      return _if_3(_isNil_1(_item), function () {
        return null;
      }, function () {
        let _index = _nextIndex;
        _nextIndex = _plusSign_2(_nextIndex, 1n);
        return [_index, _item];
      });
    }, function () {
      _resetInPlace_1(_input);
      return _nextIndex = 1n;
    });
  },
], [
  ["plus", "plusSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCArKQoJfQ==",
  function (_self, _anObject) {
    return _adaptToStreamAndApply_3(_anObject, _self, _plusSign_2);
  },
], [
  ["power", "circumflexAccent"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCBeKQoJfQ==",
  function (_self, _anObject) {
    return _adaptToStreamAndApply_3(_anObject, _self, _circumflexAccent_2);
  },
], [
  ["prefixSum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zY2FuKCspCgl9",
  function (_self) {
    return _scan_2(_self, _plusSign_2);
  },
], [
  ["reject"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc2VsZWN0IHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaCkubm90CgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _select_2(_self, function (_each) {
      return _not_1(_aFunction_1(_each));
    });
  },
], [
  ["removeSuccesiveDuplicates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHByZXZpb3VzID0gbmlsOwoJCXNlbGYucmVqZWN0IHsgOmVhY2ggfAoJCQkoZWFjaCA9IHByZXZpb3VzKS5pZiB7CgkJCQl0cnVlCgkJCX0gewoJCQkJcHJldmlvdXMgOj0gZWFjaDsKCQkJCWZhbHNlCgkJCX0KCQl9Cgl9",
  function (_self) {
    let _previous = null;
    return _reject_2(_self, function (_each) {
      return _if_3(_equalsSign_2(_each, _previous), function () {
        return true;
      }, function () {
        _previous = _each;
        return false;
      });
    });
  },
], [
  ["repeat"],
  ["self", "repeats"],
  "eyA6c2VsZiA6cmVwZWF0cyB8CgkJbGV0IHJlcGVhdCA9IDE7CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlsZXQgbmV4dEl0ZW0gPSBzZWxmLm5leHQ7CgkJCSgKCQkJCW5leHRJdGVtLmlzTmlsICYgewoJCQkJCXJlcGVhdCA8IHJlcGVhdHMKCQkJCX0KCQkJKS5pZlRydWUgewoJCQkJc2VsZi5yZXNldCE7CgkJCQlyZXBlYXQgOj0gcmVwZWF0ICsgMTsKCQkJCW5leHRJdGVtIDo9IHNlbGYubmV4dAoJCQl9OwoJCQluZXh0SXRlbQoJCX0gewoJCQlzZWxmLnJlc2V0ITsKCQkJcmVwZWF0IDo9IDEKCQl9Cgl9",
  function (_self, _repeats) {
    let _repeat = 1n;
    return _FunctionStream_2(function () {
      let _nextItem = _next_1(_self);
      _ifTrue_2(
        _ampersand_2(_isNil_1(_nextItem), function () {
          return _lessThanSign_2(_repeat, _repeats);
        }),
        function () {
          _resetInPlace_1(_self);
          _repeat = _plusSign_2(_repeat, 1n);
          return _nextItem = _next_1(_self);
        },
      );
      return _nextItem;
    }, function () {
      _resetInPlace_1(_self);
      return _repeat = 1n;
    });
  },
], [
  ["round"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCByb3VuZC8yKQoJfQ==",
  function (_self, _anObject) {
    return _adaptToStreamAndApply_3(_anObject, _self, _round_2);
  },
], [
  ["round"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yb3VuZCgxTCkKCX0=",
  function (_self) {
    return _round_2(_self, 1n);
  },
], [
  ["scan"],
  ["input", "aFunction/2"],
  "eyA6aW5wdXQgOmFGdW5jdGlvbi8yIHwKCQlsZXQgejEgPSBpbnB1dC5uZXh0OwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IHoyID0gaW5wdXQubmV4dDsKCQkJejEuaXNOaWwuaWYgewoJCQkJbmlsCgkJCX0gewoJCQkJbGV0IGFuc3dlciA9IHoxOwoJCQkJejIuaXNOaWwuaWYgewoJCQkJCXoxIDo9IG5pbAoJCQkJfSB7CgkJCQkJejEgOj0gYUZ1bmN0aW9uKHoxLCB6MikKCQkJCX07CgkJCQlhbnN3ZXIKCQkJfQoJCX0gewoJCQlpbnB1dC5yZXNldCE7CgkJCXoxIDo9IGlucHV0Lm5leHQKCQl9Cgl9",
  function (_input, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _input, _aFunction_2",
    );

    let _z1 = _next_1(_input);
    return _FunctionStream_2(function () {
      let _z2 = _next_1(_input);
      return _if_3(_isNil_1(_z1), function () {
        return null;
      }, function () {
        let _answer = _z1;
        _if_3(_isNil_1(_z2), function () {
          return _z1 = null;
        }, function () {
          return _z1 = _aFunction_2(_z1, _z2);
        });
        return _answer;
      });
    }, function () {
      _resetInPlace_1(_input);
      return _z1 = _next_1(_input);
    });
  },
], [
  ["select"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IG5leHRJdGVtID0gc2VsZi5uZXh0OwoJCQl7CgkJCQluZXh0SXRlbS5pc05pbCB8IHsKCQkJCQlhRnVuY3Rpb24obmV4dEl0ZW0pCgkJCQl9CgkJCX0ud2hpbGVGYWxzZSB7CgkJCQluZXh0SXRlbSA6PSBzZWxmLm5leHQKCQkJfTsKCQkJbmV4dEl0ZW0KCQl9IHsKCQkJc2VsZi5yZXNldCEKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _FunctionStream_2(function () {
      let _nextItem = _next_1(_self);
      _whileFalse_2(function () {
        return _verticalLine_2(_isNil_1(_nextItem), function () {
          return _aFunction_1(_nextItem);
        });
      }, function () {
        return _nextItem = _next_1(_self);
      });
      return _nextItem;
    }, function () {
      return _resetInPlace_1(_self);
    });
  },
], [
  ["subtract", "hyphenMinus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCAtKQoJfQ==",
  function (_self, _anObject) {
    return _adaptToStreamAndApply_3(_anObject, _self, _hyphenMinus_2);
  },
], [
  ["take"],
  ["self", "limit"],
  "eyA6c2VsZiA6bGltaXQgfAoJCWxldCBjb3VudCA9IDFMOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJKGNvdW50ID4gbGltaXQpLmlmIHsKCQkJCW5pbAoJCQl9IHsKCQkJCWNvdW50IDo9IGNvdW50ICsgMUw7CgkJCQlzZWxmLm5leHQKCQkJfQoJCX0gewoJCQljb3VudCA6PSAxTDsKCQkJc2VsZi5yZXNldCEKCQl9Cgl9",
  function (_self, _limit) {
    let _count = 1n;
    return _FunctionStream_2(function () {
      return _if_3(_greaterThanSign_2(_count, _limit), function () {
        return null;
      }, function () {
        _count = _plusSign_2(_count, 1n);
        return _next_1(_self);
      });
    }, function () {
      _count = 1n;
      return _resetInPlace_1(_self);
    });
  },
], [
  ["takeWhile"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IGFuc3dlciA9IHNlbGYubmV4dDsKCQkJYUZ1bmN0aW9uKGFuc3dlcikuaWYgewoJCQkJYW5zd2VyCgkJCX0gewoJCQkJbmlsCgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCEKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _FunctionStream_2(function () {
      let _answer = _next_1(_self);
      return _if_3(_aFunction_1(_answer), function () {
        return _answer;
      }, function () {
        return null;
      });
    }, function () {
      return _resetInPlace_1(_self);
    });
  },
], [
  ["times", "asterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCAqKQoJfQ==",
  function (_self, _anObject) {
    return _adaptToStreamAndApply_3(_anObject, _self, _asterisk_2);
  },
], [
  ["withCollect"],
  ["self", "aStream", "aFunction/2"],
  "eyA6c2VsZiA6YVN0cmVhbSA6YUZ1bmN0aW9uLzIgfAoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IHNlbGZOZXh0ID0gc2VsZi5uZXh0OwoJCQlsZXQgYVN0cmVhbU5leHQgPSBhU3RyZWFtLm5leHQ7CgkJCShzZWxmTmV4dC5pc05pbCB8IHsKCQkJCWFTdHJlYW1OZXh0LmlzTmlsCgkJCX0pLmlmIHsKCQkJCW5pbAoJCQl9IHsKCQkJCWFGdW5jdGlvbihzZWxmTmV4dCwgYVN0cmVhbU5leHQpCgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCE7CgkJCWFTdHJlYW0ucmVzZXQhCgkJfQoJfQ==",
  function (_self, _aStream, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aStream, _aFunction_2",
    );

    return _FunctionStream_2(function () {
      let _selfNext = _next_1(_self);
      let _aStreamNext = _next_1(_aStream);
      return _if_3(
        _verticalLine_2(_isNil_1(_selfNext), function () {
          return _isNil_1(_aStreamNext);
        }),
        function () {
          return null;
        },
        function () {
          return _aFunction_2(_selfNext, _aStreamNext);
        },
      );
    }, function () {
      _resetInPlace_1(_self);
      return _resetInPlace_1(_aStream);
    });
  },
], [
  ["withWithCollect"],
  ["self", "aStream", "anotherStream", "aFunction/3"],
  "eyA6c2VsZiA6YVN0cmVhbSA6YW5vdGhlclN0cmVhbSA6YUZ1bmN0aW9uLzMgfAoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IHNlbGZOZXh0ID0gc2VsZi5uZXh0OwoJCQlsZXQgYVN0cmVhbU5leHQgPSBhU3RyZWFtLm5leHQ7CgkJCWxldCBhbm90aGVyU3RyZWFtTmV4dCA9IGFub3RoZXJTdHJlYW0ubmV4dDsKCQkJKHNlbGZOZXh0LmlzTmlsIHwgewoJCQkJYVN0cmVhbU5leHQuaXNOaWwgfCB7CgkJCQkJYW5vdGhlclN0cmVhbU5leHQuaXNOaWwKCQkJCX0KCQkJfSkuaWYgewoJCQkJbmlsCgkJCX0gewoJCQkJYUZ1bmN0aW9uKHNlbGZOZXh0LCBhU3RyZWFtTmV4dCwgYW5vdGhlclN0cmVhbU5leHQpCgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCE7CgkJCWFTdHJlYW0ucmVzZXQhOwoJCQlhbm90aGVyU3RyZWFtLnJlc2V0IQoJCX0KCX0=",
  function (_self, _aStream, _anotherStream, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _self, _aStream, _anotherStream, _aFunction_3",
    );

    return _FunctionStream_2(function () {
      let _selfNext = _next_1(_self);
      let _aStreamNext = _next_1(_aStream);
      let _anotherStreamNext = _next_1(_anotherStream);
      return _if_3(
        _verticalLine_2(_isNil_1(_selfNext), function () {
          return _verticalLine_2(_isNil_1(_aStreamNext), function () {
            return _isNil_1(_anotherStreamNext);
          });
        }),
        function () {
          return null;
        },
        function () {
          return _aFunction_3(_selfNext, _aStreamNext, _anotherStreamNext);
        },
      );
    }, function () {
      _resetInPlace_1(_self);
      _resetInPlace_1(_aStream);
      return _resetInPlace_1(_anotherStream);
    });
  },
]]);
_declareMethodList_3(["@Number"], "FunctionStream", [[
  ["adaptToStreamAndApply"],
  ["self", "aStream", "aFunction/2"],
  "eyA6c2VsZiA6YVN0cmVhbSA6YUZ1bmN0aW9uLzIgfAoJCWFTdHJlYW0uY29sbGVjdCB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKGVhY2gsIHNlbGYpCgkJfQoJfQ==",
  function (_self, _aStream, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aStream, _aFunction_2",
    );

    return _collect_2(_aStream, function (_each) {
      return _aFunction_2(_each, _self);
    });
  },
]]);
