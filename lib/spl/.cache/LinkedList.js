_declareType_6(
  "LinkedList",
  false,
  "LinkedList",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Add",
    "@Remove",
    "@Sequence",
  ],
  ["firstLink", "lastLink"],
  null,
);
_declareMethodList_3(["LinkedList"], "LinkedList", [[
  ["List", "linkedListToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZi5zaXplLCBuaWwpOwoJCWxldCBpbmRleCA9IDE7CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJYW5zd2VyW2luZGV4XSA6PSBlYWNoOwoJCQlpbmRleCA6PSBpbmRleCArIDEKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = _List_2(_size_1(_self), null);
    let _index = 1n;
    _do_2(_self, function (_each) {
      _putInPlace_3(_answer, _index, _each);
      return _index = _plusSign_2(_index, 1n);
    });
    return _answer;
  },
], [
  ["addFirstInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBhTGluayA9IExpbmsoYW5PYmplY3QsIHNlbGYuZmlyc3RMaW5rKTsKCQlzZWxmLmlzRW1wdHkuaWZUcnVlIHsKCQkJc2VsZi5sYXN0TGluayA6PSBhTGluawoJCX07CgkJc2VsZi5maXJzdExpbmsgOj0gYUxpbms7CgkJYUxpbmsKCX0=",
  function (_self, _anObject) {
    let _aLink = _Link_2(_anObject, _firstLink_1(_self));
    _ifTrue_2(_isEmpty_1(_self), function () {
      return _lastLinkMutateInPlace_2(_self, _aLink);
    });
    _firstLinkMutateInPlace_2(_self, _aLink);
    return _aLink;
  },
], [
  ["addLastInPlace", "addInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBhTGluayA9IExpbmsoYW5PYmplY3QsIG5pbCk7CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJc2VsZi5maXJzdExpbmsgOj0gYUxpbmsKCQl9IHsKCQkJc2VsZi5sYXN0TGluay5uZXh0TGluayA6PSBhTGluawoJCX07CgkJc2VsZi5sYXN0TGluayA6PSBhTGluazsKCQlhTGluawoJfQ==",
  function (_self, _anObject) {
    let _aLink = _Link_2(_anObject, null);
    _if_3(_isEmpty_1(_self), function () {
      return _firstLinkMutateInPlace_2(_self, _aLink);
    }, function () {
      return _nextLinkMutateInPlace_2(_lastLink_1(_self), _aLink);
    });
    _lastLinkMutateInPlace_2(_self, _aLink);
    return _aLink;
  },
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCXNlbGYubGlua0F0SWZBYnNlbnQoaW5kZXgsIGlmQWJzZW50LzApLnZhbHVlCgl9",
  function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    );

    return _value_1(_linkAtIfAbsent_3(_self, _index, _ifAbsent_0));
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhTGluayA9IHNlbGYuZmlyc3RMaW5rOwoJCWxldCBhbnN3ZXIgPSBMaW5rZWRMaXN0KCk7CgkJewoJCQlhTGluayA9IG5pbAoJCX0ud2hpbGVGYWxzZSB7CgkJCWFuc3dlci5hZGQhKGFGdW5jdGlvbihhTGluay52YWx1ZSkpOwoJCQlhTGluayA6PSBhTGluay5uZXh0TGluawoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _aLink = _firstLink_1(_self);
    let _answer = _LinkedList_0();
    _whileFalse_2(function () {
      return _equalsSign_2(_aLink, null);
    }, function () {
      _addInPlace_2(_answer, _aFunction_1(_value_1(_aLink)));
      return _aLink = _nextLink_1(_aLink);
    });
    return _answer;
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaWZOb3RFbXB0eSB7CgkJCXNlbGYuZmlyc3RMaW5rLmRvKGFGdW5jdGlvbi8xKQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _ifNotEmpty_2(_self, function () {
      return _do_2(_firstLink_1(_self), _aFunction_1);
    });
  },
], [
  ["indices"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCVJhbmdlKDEsIHNlbGYuc2l6ZSkKCX0=",
  function (_self, _index) {
    return _Range_2(1n, _size_1(_self));
  },
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdExpbmsuaXNOaWwKCX0=",
  function (_self) {
    return _isNil_1(_firstLink_1(_self));
  },
], [
  ["linkAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuaWZFbXB0eSB7CgkJCXNlbGYuZXJyb3IoJ2xpbmtBdDogZW1wdHknKQoJCX0gewoJCQlzZWxmLmZpcnN0TGluay5saW5rQXQoaW5kZXgpCgkJfQoJfQ==",
  function (_self, _index) {
    return _ifEmpty_3(_self, function () {
      return _error_2(_self, "linkAt: empty");
    }, function () {
      return _linkAt_2(_firstLink_1(_self), _index);
    });
  },
], [
  ["linkAtIfAbsent"],
  ["self", "index", "errorFunction/0"],
  "eyA6c2VsZiA6aW5kZXggOmVycm9yRnVuY3Rpb24vMCB8CgkJc2VsZi5pZkVtcHR5IHsKCQkJZXJyb3JGdW5jdGlvbigpCgkJfSB7CgkJCXNlbGYuZmlyc3RMaW5rLmxpbmtBdElmQWJzZW50KGluZGV4LCBlcnJvckZ1bmN0aW9uLzApCgkJfQoJfQ==",
  function (_self, _index, _errorFunction_0) {
    sl.splArityCheck(
      _errorFunction_0,
      0,
      "Function definition: _self, _index, _errorFunction_0",
    );

    return _ifEmpty_3(_self, function () {
      return _errorFunction_0();
    }, function () {
      return _linkAtIfAbsent_3(_firstLink_1(_self), _index, _errorFunction_0);
    });
  },
], [
  ["linkOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaWZFbXB0eSB7CgkJCXNlbGYuZXJyb3IoJ2xpbmtPZjogZW1wdHknKQoJCX0gewoJCQlzZWxmLmZpcnN0TGluay5saW5rT2YoYW5PYmplY3QpCgkJfQoJfQ==",
  function (_self, _anObject) {
    return _ifEmpty_3(_self, function () {
      return _error_2(_self, "linkOf: empty");
    }, function () {
      return _linkOf_2(_firstLink_1(_self), _anObject);
    });
  },
], [
  ["linkOfIfAbsent"],
  ["self", "anObject", "errorFunction/0"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmVycm9yRnVuY3Rpb24vMCB8CgkJc2VsZi5pZkVtcHR5IHsKCQkJZXJyb3JGdW5jdGlvbigpCgkJfSB7CgkJCXNlbGYuZmlyc3RMaW5rLmxpbmtPZklmQWJzZW50KGFuT2JqZWN0LCBlcnJvckZ1bmN0aW9uLzApCgkJfQoJfQ==",
  function (_self, _anObject, _errorFunction_0) {
    sl.splArityCheck(
      _errorFunction_0,
      0,
      "Function definition: _self, _anObject, _errorFunction_0",
    );

    return _ifEmpty_3(_self, function () {
      return _errorFunction_0();
    }, function () {
      return _linkOfIfAbsent_3(
        _firstLink_1(_self),
        _anObject,
        _errorFunction_0,
      );
    });
  },
], [
  ["linksDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaWZOb3RFbXB0eSB7CgkJCXNlbGYuZmlyc3RMaW5rLmxpbmtzRG8oYUZ1bmN0aW9uLzEpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _ifNotEmpty_2(_self, function () {
      return _linksDo_2(_firstLink_1(_self), _aFunction_1);
    });
  },
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdExpbmsuaWZOb3ROaWwgewoJCQlsZXQgYUxpbmsgPSBzZWxmLmZpcnN0TGluayA6PSBzZWxmLmZpcnN0TGluay5jb3B5OwoJCQl7CgkJCQlhTGluay5uZXh0TGluay5pc05pbAoJCQl9LndoaWxlRmFsc2UgewoJCQkJYUxpbmsubmV4dExpbmsgOj0gKGFMaW5rIDo9IGFMaW5rLm5leHRMaW5rLmNvcHkpCgkJCX07CgkJCXNlbGYubGFzdExpbmsgOj0gYUxpbmsKCQl9Cgl9",
  function (_self) {
    return _ifNotNil_2(_firstLink_1(_self), function () {
      let _aLink = _firstLinkMutateInPlace_2(
        _self,
        _copy_1(_firstLink_1(_self)),
      );
      _whileFalse_2(function () {
        return _isNil_1(_nextLink_1(_aLink));
      }, function () {
        return _nextLinkMutateInPlace_2(
          _aLink,
          _aLink = _copy_1(_nextLink_1(_aLink)),
        );
      });
      return _lastLinkMutateInPlace_2(_self, _aLink);
    });
  },
], [
  ["putInPlace"],
  ["self", "index", "anObject"],
  "eyA6c2VsZiA6aW5kZXggOmFuT2JqZWN0IHwKCQlzZWxmLnB1dExpbmshKAoJCQlpbmRleCwKCQkJc2VsZi5saW5rT2ZJZkFic2VudChhbk9iamVjdCkgewoJCQkJTGluayhhbk9iamVjdCwgbmlsKQoJCQl9CgkJKQoJfQ==",
  function (_self, _index, _anObject) {
    return _putLinkInPlace_3(
      _self,
      _index,
      _linkOfIfAbsent_3(_self, _anObject, function () {
        return _Link_2(_anObject, null);
      }),
    );
  },
], [
  ["putLinkInPlace"],
  ["self", "index", "aLink"],
  "eyA6c2VsZiA6aW5kZXggOmFMaW5rIHwKCQkvKiBQdXR0aW5nIGEgbGluayB3aGljaCBpcyBhbHJlYWR5IGluIHRoZSBsaXN0IHdpbGwgY3JlYXRlIGFuIGluZmluaXRlIGxvb3AgKi8KCQlzZWxmLmluY2x1ZGVzSW5kZXgoaW5kZXgpLmlmRmFsc2UgewoJCQknTGlua2VkTGlzdD4+cHV0TGluayE6IGVycm9yT3V0T2ZCb3VuZHMnLmVycm9yCgkJfTsKCQkoaW5kZXggPSAxKS5pZiB7CgkJCWFMaW5rLm5leHRMaW5rIDo9IHNlbGYuZmlyc3RMaW5rLm5leHRMaW5rOwoJCQlzZWxmLmZpcnN0TGluayA6PSBhTGluazsKCQkJYUxpbmsubmV4dExpbmsuaWZOaWwgewoJCQkJc2VsZi5sYXN0TGluayA6PSBhTGluawoJCQl9CgkJfSB7CgkJCWxldCBwcmV2aW91c0xpbmsgPSBzZWxmLmxpbmtBdChpbmRleCAtIDEpOwoJCQlsZXQgbmV4dExpbmsgPSBwcmV2aW91c0xpbmsubmV4dExpbmsubmV4dExpbms7CgkJCW5leHRMaW5rLmlmTmlsIHsKCQkJCWFMaW5rLm5leHRMaW5rIDo9IHNlbGYubGFzdExpbmsKCQkJfSB7CgkJCQlhTGluay5uZXh0TGluayA6PSBuZXh0TGluawoJCQl9OwoJCQlwcmV2aW91c0xpbmsubmV4dExpbmsgOj0gYUxpbms7CgkJCW5leHRMaW5rLmlmTmlsIHsKCQkJCXNlbGYubGFzdExpbmsgOj0gYUxpbms7CgkJCQlhTGluay5uZXh0TGluayA6PSBuaWwKCQkJfQoJCX07CgkJYUxpbmsKCX0=",
  function (_self, _index, _aLink) {
    _ifFalse_2(_includesIndex_2(_self, _index), function () {
      return _error_1("LinkedList>>putLink!: errorOutOfBounds");
    });
    _if_3(_equalsSign_2(_index, 1n), function () {
      _nextLinkMutateInPlace_2(_aLink, _nextLink_1(_firstLink_1(_self)));
      _firstLinkMutateInPlace_2(_self, _aLink);
      return _ifNil_2(_nextLink_1(_aLink), function () {
        return _lastLinkMutateInPlace_2(_self, _aLink);
      });
    }, function () {
      let _previousLink = _linkAt_2(_self, _hyphenMinus_2(_index, 1n));
      let _nextLink = _nextLink_1(_nextLink_1(_previousLink));
      _ifNil_3(_nextLink, function () {
        return _nextLinkMutateInPlace_2(_aLink, _lastLink_1(_self));
      }, function () {
        return _nextLinkMutateInPlace_2(_aLink, _nextLink);
      });
      _nextLinkMutateInPlace_2(_previousLink, _aLink);
      return _ifNil_2(_nextLink, function () {
        _lastLinkMutateInPlace_2(_self, _aLink);
        return _nextLinkMutateInPlace_2(_aLink, null);
      });
    });
    return _aLink;
  },
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdExpbmsgOj0gbmlsOwoJCXNlbGYubGFzdExpbmsgOj0gbmlsCgl9",
  function (_self) {
    _firstLinkMutateInPlace_2(_self, null);
    return _lastLinkMutateInPlace_2(_self, null);
  },
], [
  ["removeAllSuchThatInPlace"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoKS5pZlRydWUgewoJCQkJc2VsZi5yZW1vdmUhKGVhY2gpCgkJCX0KCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_self, function (_each) {
      return _ifTrue_2(_aFunction_1(_each), function () {
        return _removeInPlace_2(_self, _each);
      });
    });
  },
], [
  ["removeFirstInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9sZExpbmsgPSBzZWxmLmZpcnN0TGluazsKCQlzZWxmLmVtcHR5Q2hlY2s7CgkJKHNlbGYuZmlyc3RMaW5rID09IHNlbGYubGFzdExpbmspLmlmIHsKCQkJc2VsZi5yZW1vdmVBbGwhCgkJfSB7CgkJCXNlbGYuZmlyc3RMaW5rIDo9IG9sZExpbmsubmV4dExpbmsKCQl9OwoJCW9sZExpbmsubmV4dExpbmsgOj0gbmlsOwoJCW9sZExpbmsudmFsdWUKCX0=",
  function (_self) {
    let _oldLink = _firstLink_1(_self);
    _emptyCheck_1(_self);
    _if_3(
      _equalsSignEqualsSign_2(_firstLink_1(_self), _lastLink_1(_self)),
      function () {
        return _removeAllInPlace_1(_self);
      },
      function () {
        return _firstLinkMutateInPlace_2(_self, _nextLink_1(_oldLink));
      },
    );
    _nextLinkMutateInPlace_2(_oldLink, null);
    return _value_1(_oldLink);
  },
], [
  ["removeIfAbsentInPlace"],
  ["self", "anObject", "aFunction/0"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8wIHwKCQlsZXQgbGluayA9IHNlbGYubGlua09mSWZBYnNlbnQoYW5PYmplY3QsIGFGdW5jdGlvbi8wKTsKCQlzZWxmLnJlbW92ZUxpbmtJZkFic2VudCEobGluaykgewoJCQlhRnVuY3Rpb24oKQoJCX07CgkJYW5PYmplY3QKCX0=",
  function (_self, _anObject, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _anObject, _aFunction_0",
    );

    let _link = _linkOfIfAbsent_3(_self, _anObject, _aFunction_0);
    _removeLinkIfAbsentInPlace_3(_self, _link, function () {
      return _aFunction_0();
    });
    return _anObject;
  },
], [
  ["removeLastInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9sZExpbmsgPSBzZWxmLmxhc3RMaW5rOwoJCWxldCBhTGluayA9IG5pbDsKCQlzZWxmLmVtcHR5Q2hlY2s7CgkJKHNlbGYuZmlyc3RMaW5rID09IHNlbGYubGFzdExpbmspLmlmIHsKCQkJc2VsZi5yZW1vdmVBbGwhCgkJfSB7CgkJCWFMaW5rIDo9IHNlbGYuZmlyc3RMaW5rOwoJCQl7CgkJCQlhTGluay5uZXh0TGluayA9PSBvbGRMaW5rCgkJCX0ud2hpbGVGYWxzZSB7CgkJCQlhTGluayA6PSBhTGluay5uZXh0TGluawoJCQl9OwoJCQlhTGluay5uZXh0TGluayA6PSBuaWw7CgkJCXNlbGYubGFzdExpbmsgOj0gYUxpbmsKCQl9OwoJCW9sZExpbmsubmV4dExpbmsgOj0gbmlsOwoJCW9sZExpbmsudmFsdWUKCX0=",
  function (_self) {
    let _oldLink = _lastLink_1(_self);
    let _aLink = null;
    _emptyCheck_1(_self);
    _if_3(
      _equalsSignEqualsSign_2(_firstLink_1(_self), _lastLink_1(_self)),
      function () {
        return _removeAllInPlace_1(_self);
      },
      function () {
        _aLink = _firstLink_1(_self);
        _whileFalse_2(function () {
          return _equalsSignEqualsSign_2(_nextLink_1(_aLink), _oldLink);
        }, function () {
          return _aLink = _nextLink_1(_aLink);
        });
        _nextLinkMutateInPlace_2(_aLink, null);
        return _lastLinkMutateInPlace_2(_self, _aLink);
      },
    );
    _nextLinkMutateInPlace_2(_oldLink, null);
    return _value_1(_oldLink);
  },
], [
  ["removeLinkIfAbsentInPlace"],
  ["self", "aLink", "aFunction/0"],
  "eyA6c2VsZiA6YUxpbmsgOmFGdW5jdGlvbi8wIHwKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJKGFMaW5rID09IHNlbGYuZmlyc3RMaW5rKS5pZiB7CgkJCQlzZWxmLmZpcnN0TGluayA6PSBhTGluay5uZXh0TGluazsKCQkJCShhTGluayA9PSBzZWxmLmxhc3RMaW5rKS5pZlRydWUgewoJCQkJCXNlbGYubGFzdExpbmsgOj0gbmlsCgkJCQl9CgkJCX0gewoJCQkJbGV0IHRlbXBMaW5rID0gc2VsZi5maXJzdExpbms7CgkJCQl7CgkJCQkJdGVtcExpbmsuaWZOaWwgewoJCQkJCQlhRnVuY3Rpb24oKS5yZXR1cm4KCQkJCQl9OwoJCQkJCXRlbXBMaW5rLm5leHRMaW5rID09IGFMaW5rCgkJCQl9LndoaWxlRmFsc2UgewoJCQkJCXRlbXBMaW5rIDo9IHRlbXBMaW5rLm5leHRMaW5rCgkJCQl9OwoJCQkJdGVtcExpbmsubmV4dExpbmsgOj0gYUxpbmsubmV4dExpbms7CgkJCQkoYUxpbmsgPT0gc2VsZi5sYXN0TGluaykuaWZUcnVlIHsKCQkJCQlzZWxmLmxhc3RMaW5rIDo9IHRlbXBMaW5rCgkJCQl9CgkJCX07CgkJCWFMaW5rCgkJfQoJfQ==",
  function (_self, _aLink, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aLink, _aFunction_0",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _if_3(_equalsSignEqualsSign_2(_aLink, _firstLink_1(_self)), function () {
        _firstLinkMutateInPlace_2(_self, _nextLink_1(_aLink));
        return _ifTrue_2(
          _equalsSignEqualsSign_2(_aLink, _lastLink_1(_self)),
          function () {
            return _lastLinkMutateInPlace_2(_self, null);
          },
        );
      }, function () {
        let _tempLink = _firstLink_1(_self);
        _whileFalse_2(function () {
          _ifNil_2(_tempLink, function () {
            return _return_1(_aFunction_0());
          });
          return _equalsSignEqualsSign_2(_nextLink_1(_tempLink), _aLink);
        }, function () {
          return _tempLink = _nextLink_1(_tempLink);
        });
        _nextLinkMutateInPlace_2(_tempLink, _nextLink_1(_aLink));
        return _ifTrue_2(
          _equalsSignEqualsSign_2(_aLink, _lastLink_1(_self)),
          function () {
            return _lastLinkMutateInPlace_2(_self, _tempLink);
          },
        );
      });
      return _aLink;
    });
  },
], [
  ["reverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpbmtlZExpc3QoKTsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkRmlyc3QhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = _LinkedList_0();
    _do_2(_self, function (_each) {
      return _addFirstInPlace_2(_answer, _each);
    });
    return _answer;
  },
], [
  ["select"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBMaW5rZWRMaXN0KCk7CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJZWFjaC5hRnVuY3Rpb24uaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKGVhY2gpCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = _LinkedList_0();
    _do_2(_self, function (_each) {
      return _ifTrue_2(_aFunction_1(_each), function () {
        return _addInPlace_2(_answer, _each);
      });
    });
    return _answer;
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJMEwKCQl9IHsKCQkJc2VsZi5maXJzdExpbmsuc2l6ZQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isEmpty_1(_self), function () {
      return 0n;
    }, function () {
      return _size_1(_firstLink_1(_self));
    });
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlMaW5rZWRMaXN0LzAuZW1wdHlTcGVjaWVzCgl9",
  function (_unused) {
    return _emptySpecies_1(_LinkedList_0);
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0xpbmtlZExpc3QoJSknLmZvcm1hdChbc2VsZi5MaXN0LnN0b3JlU3RyaW5nXSkKCX0=",
  function (_self) {
    return _format_2("LinkedList(%)", [_storeString_1(_List_1(_self))]);
  },
]]);
_declareMethodList_3(["@Collection"], "LinkedList", [[
  ["LinkedList", "collectionToLinkedList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpbmtlZExpc3QoKTsKCQlhbnN3ZXIuYWRkQWxsIShzZWxmKTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = _LinkedList_0();
    _addAllInPlace_2(_answer, _self);
    return _answer;
  },
]]);
_declareMethodList_3(["Void"], "LinkedList", [[
  ["LinkedList", "emptyLinkedList"],
  [],
  "ewoJCW5ld0xpbmtlZExpc3QoKS5pbml0aWFsaXplU2xvdHMobmlsLCBuaWwpCgl9",
  function () {
    return _initializeSlots_3(_newLinkedList_0(), null, null);
  },
]]);
