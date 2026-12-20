_declareType_6(
  "Heap",
  false,
  "Heap",
  ["@Object", "@Copy", "@Equal", "@Do", "@At", "@Add", "@Remove"],
  ["array", "sortFunction", "indexUpdateFunction"],
  "List",
);
_declareMethodList_3(["Heap"], "Heap", [[
  ["addInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXJyYXkuYWRkIShhbk9iamVjdCk7CgkJc2VsZi5pbmRleFVwZGF0ZShhbk9iamVjdCwgc2VsZi5zaXplKTsKCQlzZWxmLnVwSGVhcChzZWxmLnNpemUpOwoJCWFuT2JqZWN0Cgl9",
  function (_self, _anObject) {
    _addInPlace_2(_array_1(_self), _anObject);
    _indexUpdate_3(_self, _anObject, _size_1(_self));
    _upHeap_2(_self, _size_1(_self));
    return _anObject;
  },
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXRJZkFic2VudChpbmRleCkgewoJCQlzZWxmLmVycm9yKCdhdDogaW52YWxpZCBpbmRleCcpCgkJfQoJfQ==",
  function (_self, _index) {
    return _atIfAbsent_3(_self, _index, function () {
      return _error_2(_self, "at: invalid index");
    });
  },
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCShpbmRleCA+IHNlbGYuc2l6ZSkuaWYgewoJCQlpZkFic2VudCgpCgkJfSB7CgkJCXNlbGYuYXJyYXkuYXQoaW5kZXgpCgkJfQoJfQ==",
  function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    );

    return _if_3(_greaterThanSign_2(_index, _size_1(_self)), function () {
      return _ifAbsent_0();
    }, function () {
      return _at_2(_array_1(_self), _index);
    });
  },
], [
  ["capacity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplCgl9",
  function (_self) {
    return _size_1(_self);
  },
], [
  ["compareItems"],
  ["self", "anItem", "anotherItem"],
  "eyA6c2VsZiA6YW5JdGVtIDphbm90aGVySXRlbSB8CgkJbGV0IHNvcnRGdW5jdGlvbi8yID0gc2VsZi5zb3J0RnVuY3Rpb24uaWZOaWwgewoJCQlwcmVjZWRlcy8yCgkJfTsKCQlzb3J0RnVuY3Rpb24oYW5JdGVtLCBhbm90aGVySXRlbSkKCX0=",
  function (_self, _anItem, _anotherItem) {
    let _sortFunction_2 = _ifNil_2(_sortFunction_1(_self), function () {
      return _precedes_2;
    });
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Initializer: _sortFunction_2",
    );
    return _sortFunction_2(_anItem, _anotherItem);
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYXJyYXkuZG8oYUZ1bmN0aW9uLzEpCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_array_1(_self), _aFunction_1);
  },
], [
  ["downHeap"],
  ["self", "anIndex"],
  "eyA6c2VsZiA6YW5JbmRleCB8CgkJbGV0IGFycmF5ID0gc2VsZi5hcnJheTsKCQlsZXQgc2l6ZSA9IGFycmF5LnNpemU7CgkJbGV0IHZhbHVlID0gYXJyYXlbYW5JbmRleF07CgkJbGV0IGluZGV4ID0gYW5JbmRleDsKCQlsZXQgY2hpbGRJbmRleCA9IG5pbDsKCQlsZXQgY2hpbGRWYWx1ZSA9IG5pbDsKCQl7CgkJCShjaGlsZEluZGV4IDo9ICgyTCAqIGluZGV4KSkgPj0gc2l6ZSB8IHsKCQkJCWNoaWxkVmFsdWUgOj0gYXJyYXlbY2hpbGRJbmRleF07CgkJCQlzZWxmLmNvbXBhcmVJdGVtcyhhcnJheVtjaGlsZEluZGV4ICsgMUxdLCBjaGlsZFZhbHVlKS5pZlRydWUgewoJCQkJCWNoaWxkSW5kZXggOj0gY2hpbGRJbmRleCArIDFMOwoJCQkJCWNoaWxkVmFsdWUgOj0gYXJyYXlbY2hpbGRJbmRleF0KCQkJCX07CgkJCQlzZWxmLmNvbXBhcmVJdGVtcyh2YWx1ZSwgY2hpbGRWYWx1ZSkKCQkJfQoJCX0ud2hpbGVGYWxzZSB7CgkJCWFycmF5W2luZGV4XSA6PSBjaGlsZFZhbHVlOwoJCQlzZWxmLmluZGV4VXBkYXRlKGNoaWxkVmFsdWUsIGluZGV4KTsKCQkJaW5kZXggOj0gY2hpbGRJbmRleAoJCX07CgkJKGNoaWxkSW5kZXggPSBzaXplKS5pZlRydWUgewoJCQljaGlsZFZhbHVlIDo9IGFycmF5W2NoaWxkSW5kZXhdOwoJCQlzZWxmLmNvbXBhcmVJdGVtcyh2YWx1ZSwgY2hpbGRWYWx1ZSkuaWZGYWxzZSB7CgkJCQlhcnJheVtpbmRleF0gOj0gY2hpbGRWYWx1ZTsKCQkJCXNlbGYuaW5kZXhVcGRhdGUoY2hpbGRWYWx1ZSwgaW5kZXgpOwoJCQkJaW5kZXggOj0gY2hpbGRJbmRleAoJCQl9CgkJfTsKCQlhcnJheVtpbmRleF0gOj0gdmFsdWU7CgkJc2VsZi5pbmRleFVwZGF0ZSh2YWx1ZSwgaW5kZXgpCgl9",
  function (_self, _anIndex) {
    let _array = _array_1(_self);
    let _size = _size_1(_array);
    let _value = _at_2(_array, _anIndex);
    let _index = _anIndex;
    let _childIndex = null;
    let _childValue = null;
    _whileFalse_2(function () {
      return _verticalLine_2(
        _greaterThanSignEqualsSign_2(
          _childIndex = _asterisk_2(2n, _index),
          _size,
        ),
        function () {
          _childValue = _at_2(_array, _childIndex);
          _ifTrue_2(
            _compareItems_3(
              _self,
              _at_2(_array, _plusSign_2(_childIndex, 1n)),
              _childValue,
            ),
            function () {
              _childIndex = _plusSign_2(_childIndex, 1n);
              return _childValue = _at_2(_array, _childIndex);
            },
          );
          return _compareItems_3(_self, _value, _childValue);
        },
      );
    }, function () {
      _putInPlace_3(_array, _index, _childValue);
      _indexUpdate_3(_self, _childValue, _index);
      return _index = _childIndex;
    });
    _ifTrue_2(_equalsSign_2(_childIndex, _size), function () {
      _childValue = _at_2(_array, _childIndex);
      return _ifFalse_2(
        _compareItems_3(_self, _value, _childValue),
        function () {
          _putInPlace_3(_array, _index, _childValue);
          _indexUpdate_3(_self, _childValue, _index);
          return _index = _childIndex;
        },
      );
    });
    _putInPlace_3(_array, _index, _value);
    return _indexUpdate_3(_self, _value, _index);
  },
], [
  ["first"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcnJheS5hdCgxTCkKCX0=",
  function (_self) {
    return _at_2(_array_1(_self), 1n);
  },
], [
  ["indexUpdate"],
  ["self", "anObject", "anIndex"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFuSW5kZXggfAoJCXNlbGYuaW5kZXhVcGRhdGVGdW5jdGlvbi5pZk5vdE5pbCB7CgkJCWxldCBmLzIgPSBzZWxmLmluZGV4VXBkYXRlRnVuY3Rpb247CgkJCWYoYW5PYmplY3QsIGFuSW5kZXgpCgkJfQoJfQ==",
  function (_self, _anObject, _anIndex) {
    return _ifNotNil_2(_indexUpdateFunction_1(_self), function () {
      let _f_2 = _indexUpdateFunction_1(_self);
      sl.splArityCheck(
        _f_2,
        2,
        "Initializer: _f_2",
      );
      return _f_2(_anObject, _anIndex);
    });
  },
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gMEwKCX0=",
  function (_self) {
    return _equalsSign_2(_size_1(_self), 0n);
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmID09IGFuT2JqZWN0IHwgewoJCQlhbk9iamVjdC5pc0hlYXAgJiB7CgkJCQlhbk9iamVjdC5zaXplID0gc2VsZi5zaXplICYgewoJCQkJCWFuT2JqZWN0LnNvcnRGdW5jdGlvbiA9PSBzZWxmLnNvcnRGdW5jdGlvbiAmIHsKCQkJCQkJc2VsZi5hcnJheS5zb3J0KHNlbGYuc29ydEZ1bmN0aW9uKS5pc0VxdWFsQnkoCgkJCQkJCQlhbk9iamVjdC5hcnJheS5zb3J0KHNlbGYuc29ydEZ1bmN0aW9uKSwKCQkJCQkJCWFGdW5jdGlvbi8yCgkJCQkJCSkKCQkJCQl9CgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _verticalLine_2(
      _equalsSignEqualsSign_2(_self, _anObject),
      function () {
        return _ampersand_2(_isHeap_1(_anObject), function () {
          return _ampersand_2(
            _equalsSign_2(_size_1(_anObject), _size_1(_self)),
            function () {
              return _ampersand_2(
                _equalsSignEqualsSign_2(
                  _sortFunction_1(_anObject),
                  _sortFunction_1(_self),
                ),
                function () {
                  return _isEqualBy_3(
                    _sort_2(_array_1(_self), _sortFunction_1(_self)),
                    _sort_2(_array_1(_anObject), _sortFunction_1(_self)),
                    _aFunction_2,
                  );
                },
              );
            },
          );
        });
      },
    );
  },
], [
  ["isValid"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFycmF5ID0gc2VsZi5hcnJheTsKCQlsZXQgc2l6ZSA9IGFycmF5LnNpemU7CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCTFMLnRvRG8oc2l6ZSAvLyAyTCkgeyA6aW5kZXggfAoJCQkJbGV0IGNoaWxkSW5kZXggPSAyTCAqIGluZGV4OwoJCQkJc2VsZi5jb21wYXJlSXRlbXMoYXJyYXlbaW5kZXhdLCBhcnJheVtjaGlsZEluZGV4XSkuaWZGYWxzZSB7CgkJCQkJZmFsc2UucmV0dXJuCgkJCQl9OwoJCQkJKGNoaWxkSW5kZXggPCBzaXplKS5pZlRydWUgewoJCQkJCWNoaWxkSW5kZXggOj0gY2hpbGRJbmRleCArIDFMOwoJCQkJCXNlbGYuY29tcGFyZUl0ZW1zKGFycmF5W2luZGV4XSwgYXJyYXlbY2hpbGRJbmRleF0pLmlmRmFsc2UgewoJCQkJCQlmYWxzZS5yZXR1cm4KCQkJCQl9CgkJCQl9CgkJCX07CgkJCXRydWUKCQl9Cgl9",
  function (_self) {
    let _array = _array_1(_self);
    let _size = _size_1(_array);
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _toDo_3(1n, _solidusSolidus_2(_size, 2n), function (_index) {
        let _childIndex = _asterisk_2(2n, _index);
        _ifFalse_2(
          _compareItems_3(
            _self,
            _at_2(_array, _index),
            _at_2(_array, _childIndex),
          ),
          function () {
            return _return_1(false);
          },
        );
        return _ifTrue_2(_lessThanSign_2(_childIndex, _size), function () {
          _childIndex = _plusSign_2(_childIndex, 1n);
          return _ifFalse_2(
            _compareItems_3(
              _self,
              _at_2(_array, _index),
              _at_2(_array, _childIndex),
            ),
            function () {
              return _return_1(false);
            },
          );
        });
      });
      return true;
    });
  },
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcnJheSA6PSBzZWxmLmFycmF5LmNvcHkKCX0=",
  function (_self) {
    return _arrayMutateInPlace_2(_self, _copy_1(_array_1(_self)));
  },
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcnJheS5yZW1vdmVBbGwhCgl9",
  function (_self) {
    return _removeAllInPlace_1(_array_1(_self));
  },
], [
  ["removeAtInPlace"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCShpbmRleCA+IHNlbGYuc2l6ZSkuaWYgewoJCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdyZW1vdmVBdCEnLCBpbmRleCkKCQl9IHsKCQkJbGV0IHJlbW92ZWQgPSBzZWxmLmFycmF5LmF0KGluZGV4KTsKCQkJKGluZGV4ID0gc2VsZi5hcnJheS5zaXplKS5pZiB7CgkJCQlzZWxmLmFycmF5LnJlbW92ZUxhc3QhCgkJCX0gewoJCQkJc2VsZi5hcnJheVtpbmRleF0gOj0gc2VsZi5hcnJheS5sYXN0OwoJCQkJc2VsZi5hcnJheS5yZW1vdmVMYXN0ITsKCQkJCSgyTCAqIGluZGV4IDw9IHNlbGYuc2l6ZSkuaWYgewoJCQkJCXNlbGYuZG93bkhlYXAoaW5kZXgpCgkJCQl9IHsKCQkJCQlzZWxmLnVwSGVhcChpbmRleCkKCQkJCX0KCQkJfTsKCQkJcmVtb3ZlZAoJCX0KCX0=",
  function (_self, _index) {
    return _if_3(_greaterThanSign_2(_index, _size_1(_self)), function () {
      return _errorInvalidIndex_3(_self, "removeAt!", _index);
    }, function () {
      let _removed = _at_2(_array_1(_self), _index);
      _if_3(_equalsSign_2(_index, _size_1(_array_1(_self))), function () {
        return _removeLastInPlace_1(_array_1(_self));
      }, function () {
        _putInPlace_3(_array_1(_self), _index, _last_1(_array_1(_self)));
        _removeLastInPlace_1(_array_1(_self));
        return _if_3(
          _lessThanSignEqualsSign_2(_asterisk_2(2n, _index), _size_1(_self)),
          function () {
            return _downHeap_2(_self, _index);
          },
          function () {
            return _upHeap_2(_self, _index);
          },
        );
      });
      return _removed;
    });
  },
], [
  ["removeFirstInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZW1vdmVBdCEoMUwpCgl9",
  function (_self) {
    return _removeAtInPlace_2(_self, 1n);
  },
], [
  ["removeIfAbsentInPlace"],
  ["self", "oldObject", "aFunction/0"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IDphRnVuY3Rpb24vMCB8CgkJbGV0IGFycmF5ID0gc2VsZi5hcnJheTsKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJMUwudG9EbyhzZWxmLnNpemUpIHsgOmkgfAoJCQkJKGFycmF5W2ldID0gb2xkT2JqZWN0KS5pZlRydWUgewoJCQkJCXNlbGYucmVtb3ZlQXQhKGkpLnJldHVybgoJCQkJfQoJCQl9OwoJCQlhRnVuY3Rpb24oKQoJCX0KCX0=",
  function (_self, _oldObject, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _oldObject, _aFunction_0",
    );

    let _array = _array_1(_self);
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _toDo_3(1n, _size_1(_self), function (_i) {
        return _ifTrue_2(
          _equalsSign_2(_at_2(_array, _i), _oldObject),
          function () {
            return _return_1(_removeAtInPlace_2(_self, _i));
          },
        );
      });
      return _aFunction_0();
    });
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcnJheS5zaXplCgl9",
  function (_self) {
    return _size_1(_array_1(_self));
  },
], [
  ["upHeap"],
  ["self", "anIndex"],
  "eyA6c2VsZiA6YW5JbmRleCB8CgkJKGFuSW5kZXggPSAxTCkuaWYgewoJCQlzZWxmLmluZGV4VXBkYXRlKHNlbGYuYXJyYXlbMUxdLCAxTCk7CgkJCXNlbGYKCQl9IHsKCQkJbGV0IGluZGV4ID0gbmlsOwoJCQlsZXQgcGFyZW50VmFsdWUgPSBuaWw7CgkJCWxldCBwYXJlbnRJbmRleCA9IG5pbDsKCQkJbGV0IHZhbHVlID0gbmlsOwoJCQl2YWx1ZSA6PSBzZWxmLmFycmF5W2luZGV4IDo9IGFuSW5kZXhdOwoJCQl7CgkJCQlpbmRleCA+IDFMICYgewoJCQkJCXBhcmVudEluZGV4IDo9IGluZGV4LmJpdFNoaWZ0UmlnaHQoMUwpOwoJCQkJCXBhcmVudFZhbHVlIDo9IHNlbGYuYXJyYXlbcGFyZW50SW5kZXhdOwoJCQkJCXNlbGYuY29tcGFyZUl0ZW1zKHZhbHVlLCBwYXJlbnRWYWx1ZSkKCQkJCX0KCQkJfS53aGlsZVRydWUgewoJCQkJc2VsZi5hcnJheVtpbmRleF0gOj0gcGFyZW50VmFsdWU7CgkJCQlzZWxmLmluZGV4VXBkYXRlKHBhcmVudFZhbHVlLCBpbmRleCk7CgkJCQlpbmRleCA6PSBwYXJlbnRJbmRleAoJCQl9OwoJCQlzZWxmLmFycmF5W2luZGV4XSA6PSB2YWx1ZTsKCQkJc2VsZi5pbmRleFVwZGF0ZSh2YWx1ZSwgaW5kZXgpCgkJfQoJfQ==",
  function (_self, _anIndex) {
    return _if_3(_equalsSign_2(_anIndex, 1n), function () {
      _indexUpdate_3(_self, _at_2(_array_1(_self), 1n), 1n);
      return _self;
    }, function () {
      let _index = null;
      let _parentValue = null;
      let _parentIndex = null;
      let _value = null;
      _value = _at_2(_array_1(_self), _index = _anIndex);
      _whileTrue_2(function () {
        return _ampersand_2(_greaterThanSign_2(_index, 1n), function () {
          _parentIndex = _bitShiftRight_2(_index, 1n);
          _parentValue = _at_2(_array_1(_self), _parentIndex);
          return _compareItems_3(_self, _value, _parentValue);
        });
      }, function () {
        _putInPlace_3(_array_1(_self), _index, _parentValue);
        _indexUpdate_3(_self, _parentValue, _index);
        return _index = _parentIndex;
      });
      _putInPlace_3(_array_1(_self), _index, _value);
      return _indexUpdate_3(_self, _value, _index);
    });
  },
]]);
_declareMethodList_3(["Void"], "Heap", [[
  ["Heap"],
  [],
  "ewoJCUhlYXAoW10pCgl9",
  function () {
    return _Heap_1([]);
  },
]]);
_declareMethodList_3(["List", "Range"], "Heap", [[
  ["Heap"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBhbnN3ZXIgPSB1bmNoZWNrZWRIZWFwKFtdLCBhRnVuY3Rpb24vMiwgbmlsKTsKCQlhbnN3ZXIuYWRkQWxsIShzZWxmKTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    let _answer = _uncheckedHeap_3([], _aFunction_2, null);
    _addAllInPlace_2(_answer, _self);
    return _answer;
  },
], [
  ["Heap"],
  ["self"],
  "eyA6c2VsZiB8CgkJSGVhcChzZWxmLCBwcmVjZWRlcy8yKQoJfQ==",
  function (_self) {
    return _Heap_2(_self, _precedes_2);
  },
]]);
