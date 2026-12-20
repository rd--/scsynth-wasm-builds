/*  Requires: Stream  */

_declareType_6(
  "CollectionStream",
  false,
  "CollectionStream",
  ["@Object", "@Copy", "@Equal", "@Do", "@Iterator", "@Collection", "@Stream"],
  ["collection", "positionIndex", "readLimit"],
  "@Sequence",
);
_declareMethodList_3(["CollectionStream"], "CollectionStream", [[
  ["backInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucG9zaXRpb24gPSAwKS5pZlRydWUgewoJCQlzZWxmLmVycm9yKCdiYWNrITogY2Fubm90IGdvIGJhY2snKQoJCX07CgkJc2VsZi5za2lwISgtMSk7CgkJc2VsZi5wZWVrCgl9",
  function (_self) {
    _ifTrue_2(_equalsSign_2(_position_1(_self), 0n), function () {
      return _error_2(_self, "back!: cannot go back");
    });
    _skipInPlace_2(_self, -1n);
    return _peek_1(_self);
  },
], [
  ["contents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLmNvcHlGcm9tVG8oMSwgc2VsZi5yZWFkTGltaXQpCgl9",
  function (_self) {
    return _copyFromTo_3(_collection_1(_self), 1n, _readLimit_1(_self));
  },
], [
  ["isAtEnd"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb3NpdGlvbkluZGV4ID49IHNlbGYucmVhZExpbWl0Cgl9",
  function (_self) {
    return _greaterThanSignEqualsSign_2(
      _positionIndex_1(_self),
      _readLimit_1(_self),
    );
  },
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0F0RW5kICYgewoJCQlzZWxmLnBvc2l0aW9uID0gMAoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(_isAtEnd_1(_self), function () {
      return _equalsSign_2(_position_1(_self), 0n);
    });
  },
], [
  ["isValidReadPosition"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlhbkludGVnZXIuaXNCZXR3ZWVuKDAsIHNlbGYucmVhZExpbWl0KQoJfQ==",
  function (_self, _anInteger) {
    return _isBetween_3(_anInteger, 0n, _readLimit_1(_self));
  },
], [
  ["last"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLmF0KHNlbGYucG9zaXRpb24pCgl9",
  function (_self) {
    return _at_2(_collection_1(_self), _position_1(_self));
  },
], [
  ["next"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0F0RW5kLmlmIHsKCQkJbmlsCgkJfSB7CgkJCXNlbGYucG9zaXRpb24gOj0gc2VsZi5wb3NpdGlvbiArIDE7CgkJCXNlbGYuY29sbGVjdGlvbltzZWxmLnBvc2l0aW9uXQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isAtEnd_1(_self), function () {
      return null;
    }, function () {
      _positionMutateInPlace_2(_self, _plusSign_2(_position_1(_self), 1n));
      return _at_2(_collection_1(_self), _position_1(_self));
    });
  },
], [
  ["next"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgZW5kUG9zaXRpb24gPSBzZWxmLnBvc2l0aW9uICsgYW5JbnRlZ2VyOwoJCShlbmRQb3NpdGlvbiA+IHNlbGYucmVhZExpbWl0KS5pZiB7CgkJCXNlbGYuZXJyb3IoJ0NvbGxlY3Rpb25TdHJlYW0+Pm5leHQ6IG5vdCBlbm91Z2ggaXRlbXMgaW4gc3RyZWFtJykKCQl9IHsKCQkJbGV0IGFuc3dlciA9IHNlbGYuY29sbGVjdGlvbi5jb3B5RnJvbVRvKHNlbGYucG9zaXRpb24gKyAxLCBlbmRQb3NpdGlvbik7CgkJCXNlbGYucG9zaXRpb24gOj0gZW5kUG9zaXRpb247CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self, _anInteger) {
    let _endPosition = _plusSign_2(_position_1(_self), _anInteger);
    return _if_3(
      _greaterThanSign_2(_endPosition, _readLimit_1(_self)),
      function () {
        return _error_2(
          _self,
          "CollectionStream>>next: not enough items in stream",
        );
      },
      function () {
        let _answer = _copyFromTo_3(
          _collection_1(_self),
          _plusSign_2(_position_1(_self), 1n),
          _endPosition,
        );
        _positionMutateInPlace_2(_self, _endPosition);
        return _answer;
      },
    );
  },
], [
  ["nextMatchAll"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlsZXQgc2F2ZWRQb3NpdGlvbiA9IHNlbGYucG9zaXRpb247CgkJCWFDb2xsZWN0aW9uLmRvIHsgOmVhY2ggfAoJCQkJKHNlbGYubmV4dCA9IGVhY2gpLmlmRmFsc2UgewoJCQkJCXNlbGYucG9zaXRpb24gOj0gc2F2ZWRQb3NpdGlvbjsKCQkJCQlmYWxzZS5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJdHJ1ZQoJCX0KCX0=",
  function (_self, _aCollection) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      let _savedPosition = _position_1(_self);
      _do_2(_aCollection, function (_each) {
        return _ifFalse_2(_equalsSign_2(_next_1(_self), _each), function () {
          _positionMutateInPlace_2(_self, _savedPosition);
          return _return_1(false);
        });
      });
      return true;
    });
  },
], [
  ["peek"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0F0RW5kLmlmIHsKCQkJbmlsCgkJfSB7CgkJCWxldCBuZXh0T2JqZWN0ID0gc2VsZi5uZXh0OwoJCQlzZWxmLnBvc2l0aW9uIDo9IHNlbGYucG9zaXRpb24gLSAxOwoJCQluZXh0T2JqZWN0CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isAtEnd_1(_self), function () {
      return null;
    }, function () {
      let _nextObject = _next_1(_self);
      _positionMutateInPlace_2(_self, _hyphenMinus_2(_position_1(_self), 1n));
      return _nextObject;
    });
  },
], [
  ["peekFor"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmlzQXRFbmQuaWZUcnVlIHsKCQkJCWZhbHNlLnJldHVybgoJCQl9OwoJCQkoc2VsZi5uZXh0ID0gYW5PYmplY3QpLmlmVHJ1ZSB7CgkJCQl0cnVlLnJldHVybgoJCQl9OwoJCQlzZWxmLnBvc2l0aW9uIDo9IHNlbGYucG9zaXRpb24gLSAxOwoJCQlmYWxzZQoJCX0KCX0=",
  function (_self, _anObject) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _ifTrue_2(_isAtEnd_1(_self), function () {
        return _return_1(false);
      });
      _ifTrue_2(_equalsSign_2(_next_1(_self), _anObject), function () {
        return _return_1(true);
      });
      _positionMutateInPlace_2(_self, _hyphenMinus_2(_position_1(_self), 1n));
      return false;
    });
  },
], [
  ["position"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb3NpdGlvbkluZGV4Cgl9",
  function (_self) {
    return _positionIndex_1(_self);
  },
], [
  ["positionError"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcigncG9zaXRpb25FcnJvcjogcG9zaXRpb24gb3V0IG9mIGJvdW5kcycpCgl9",
  function (_self) {
    return _error_2(_self, "positionError: position out of bounds");
  },
], [
  ["positionMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmlzVmFsaWRSZWFkUG9zaXRpb24oYW5JbnRlZ2VyKS5pZiB7CgkJCXNlbGYucG9zaXRpb25JbmRleCA6PSBhbkludGVnZXIKCQl9IHsKCQkJc2VsZi5wb3NpdGlvbkVycm9yCgkJfQoJfQ==",
  function (_self, _anInteger) {
    return _if_3(_isValidReadPosition_2(_self, _anInteger), function () {
      return _positionIndexMutateInPlace_2(_self, _anInteger);
    }, function () {
      return _positionError_1(_self);
    });
  },
], [
  ["resetInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb3NpdGlvbiA6PSAwCgl9",
  function (_self) {
    return _positionMutateInPlace_2(_self, 0n);
  },
], [
  ["setFromToInPlace"],
  ["self", "newStart", "newStop"],
  "eyA6c2VsZiA6bmV3U3RhcnQgOm5ld1N0b3AgfAoJCXNlbGYucG9zaXRpb24gOj0gbmV3U3RhcnQgLSAxOwoJCXNlbGYucmVhZExpbWl0IDo9IG5ld1N0b3AKCX0=",
  function (_self, _newStart, _newStop) {
    _positionMutateInPlace_2(_self, _hyphenMinus_2(_newStart, 1n));
    return _readLimitMutateInPlace_2(_self, _newStop);
  },
], [
  ["setToEndInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb3NpdGlvbiA6PSBzZWxmLnJlYWRMaW1pdAoJfQ==",
  function (_self) {
    return _positionMutateInPlace_2(_self, _readLimit_1(_self));
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkTGltaXQKCX0=",
  function (_self) {
    return _readLimit_1(_self);
  },
], [
  ["skipInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnBvc2l0aW9uIDo9IHNlbGYucG9zaXRpb24gKyBhbkludGVnZXIKCX0=",
  function (_self, _anInteger) {
    return _positionMutateInPlace_2(
      _self,
      _plusSign_2(_position_1(_self), _anInteger),
    );
  },
], [
  ["skipToInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQl7CgkJCQlzZWxmLmlzQXRFbmQKCQkJfS53aGlsZUZhbHNlIHsKCQkJCShzZWxmLm5leHQgPSBhbk9iamVjdCkuaWZUcnVlIHsKCQkJCQl0cnVlLnJldHVybgoJCQkJfQoJCQl9OwoJCQlmYWxzZQoJCX0KCX0=",
  function (_self, _anObject) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _whileFalse_2(function () {
        return _isAtEnd_1(_self);
      }, function () {
        return _ifTrue_2(_equalsSign_2(_next_1(_self), _anObject), function () {
          return _return_1(true);
        });
      });
      return false;
    });
  },
], [
  ["upTo"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBzdGFydCA9IHNlbGYucG9zaXRpb24gKyAxOwoJCWxldCBlbmQgPSBzZWxmLmNvbGxlY3Rpb24uaW5kZXhPZlN0YXJ0aW5nQXRCeShhbk9iamVjdCwgc3RhcnQsIGlzRXF1YWwvMik7CgkJKAoJCQllbmQgPSAwIHwgewoJCQkJZW5kID4gc2VsZi5yZWFkTGltaXQKCQkJfQoJCSkuaWYgewoJCQlzZWxmLnVwVG9FbmQKCQl9IHsKCQkJc2VsZi5wb3NpdGlvbiA6PSBlbmQ7CgkJCXNlbGYuY29sbGVjdGlvbi5jb3B5RnJvbVRvKHN0YXJ0LCBlbmQgLSAxKQoJCX0KCX0=",
  function (_self, _anObject) {
    let _start = _plusSign_2(_position_1(_self), 1n);
    let _end = _indexOfStartingAtBy_4(
      _collection_1(_self),
      _anObject,
      _start,
      _isEqual_2,
    );
    return _if_3(
      _verticalLine_2(_equalsSign_2(_end, 0n), function () {
        return _greaterThanSign_2(_end, _readLimit_1(_self));
      }),
      function () {
        return _upToEnd_1(_self);
      },
      function () {
        _positionMutateInPlace_2(_self, _end);
        return _copyFromTo_3(
          _collection_1(_self),
          _start,
          _hyphenMinus_2(_end, 1n),
        );
      },
    );
  },
], [
  ["upToEnd"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN0YXJ0ID0gMSArIHNlbGYucG9zaXRpb247CgkJc2VsZi5wb3NpdGlvbiA6PSBzZWxmLnJlYWRMaW1pdDsKCQlzZWxmLmNvbGxlY3Rpb24uY29weUZyb21UbyhzdGFydCwgc2VsZi5wb3NpdGlvbikKCX0=",
  function (_self) {
    let _start = _plusSign_2(1n, _position_1(_self));
    _positionMutateInPlace_2(_self, _readLimit_1(_self));
    return _copyFromTo_3(_collection_1(_self), _start, _position_1(_self));
  },
], [
  ["upToPosition"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLm5leHQoYW5JbnRlZ2VyIC0gc2VsZi5wb3NpdGlvbikKCX0=",
  function (_self, _anInteger) {
    return _next_2(_self, _hyphenMinus_2(_anInteger, _position_1(_self)));
  },
]]);
_declareMethodList_3(["List", "Range"], "CollectionStream", [[
  ["CollectionStream"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQ29sbGVjdGlvblN0cmVhbSgKCQkJc2VsZiwKCQkJMCwKCQkJc2VsZi5zaXplCgkJKQoJfQ==",
  function (_self) {
    return _uncheckedCollectionStream_3(_self, 0n, _size_1(_self));
  },
], [
  ["Iterator", "Stream"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29sbGVjdGlvblN0cmVhbShzZWxmKQoJfQ==",
  function (_self) {
    return _CollectionStream_1(_self);
  },
]]);
