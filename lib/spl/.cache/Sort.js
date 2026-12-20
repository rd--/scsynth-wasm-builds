_declareMethodList_3(["Function"], "Sort", [[
  ["compareOn"],
  ["f/1"],
  "eyA6Zi8xIHwKCQl7IDphIDpiIHwKCQkJY29tcGFyZShmKGEpLCBmKGIpKQoJCX0KCX0=",
  function (_f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1",
    );

    return function (_a, _b) {
      return _compare_2(_f_1(_a), _f_1(_b));
    };
  },
], [
  ["reverseCompareOn"],
  ["f/1"],
  "eyA6Zi8xIHwKCQl7IDphIDpiIHwKCQkJY29tcGFyZShmKGIpLCBmKGEpKQoJCX0KCX0=",
  function (_f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1",
    );

    return function (_a, _b) {
      return _compare_2(_f_1(_b), _f_1(_a));
    };
  },
]]);
_declareMethodList_3(["@Collection"], "Sort", [[
  ["alphabet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udWIuc29ydAoJfQ==",
  function (_self) {
    return _sort_1(_nub_1(_self));
  },
], [
  ["countingSort"],
  ["input", "key/1", "k"],
  "eyA6aW5wdXQgOmtleS8xIDprIHwKCQlsZXQgbiA9IGlucHV0LnNpemU7CgkJbGV0IGNvdW50ID0gTGlzdChrLCAwKTsKCQlsZXQgb3V0cHV0ID0gTGlzdChuLCBuaWwpOwoJCTEudG9EbyhuKSB7IDppIHwKCQkJbGV0IGogPSBrZXkoaW5wdXRbaV0pOwoJCQljb3VudFtqXSA6PSBjb3VudFtqXSArIDEKCQl9OwoJCTIudG9EbyhrKSB7IDppIHwKCQkJY291bnRbaV0gOj0gY291bnRbaV0gKyBjb3VudFtpIC0gMV0KCQl9OwoJCW4uZG93blRvRG8oMSkgeyA6aSB8CgkJCWxldCBqID0ga2V5KGlucHV0W2ldKTsKCQkJY291bnRbal0gOj0gY291bnRbal0gLSAxOwoJCQlvdXRwdXRbY291bnRbal0gKyAxXSA6PSBpbnB1dFtpXQoJCX07CgkJb3V0cHV0Cgl9",
  function (_input, _key_1, _k) {
    sl.splArityCheck(
      _key_1,
      1,
      "Function definition: _input, _key_1, _k",
    );

    let _n = _size_1(_input);
    let _count = _List_2(_k, 0n);
    let _output = _List_2(_n, null);
    _toDo_3(1n, _n, function (_i) {
      let _j = _key_1(_at_2(_input, _i));
      return _putInPlace_3(_count, _j, _plusSign_2(_at_2(_count, _j), 1n));
    });
    _toDo_3(2n, _k, function (_i) {
      return _putInPlace_3(
        _count,
        _i,
        _plusSign_2(_at_2(_count, _i), _at_2(_count, _hyphenMinus_2(_i, 1n))),
      );
    });
    _downToDo_3(_n, 1n, function (_i) {
      let _j = _key_1(_at_2(_input, _i));
      _putInPlace_3(_count, _j, _hyphenMinus_2(_at_2(_count, _j), 1n));
      return _putInPlace_3(
        _output,
        _plusSign_2(_at_2(_count, _j), 1n),
        _at_2(_input, _i),
      );
    });
    return _output;
  },
], [
  ["countingSort"],
  ["input", "key/1"],
  "eyA6aW5wdXQgOmtleS8xIHwKCQlsZXQgayA9IDE7CgkJaW5wdXQuZG8geyA6ZWFjaCB8CgkJCWsgOj0gbWF4KGssIGtleShlYWNoKSkKCQl9OwoJCWNvdW50aW5nU29ydChpbnB1dCwga2V5LzEsIGspCgl9",
  function (_input, _key_1) {
    sl.splArityCheck(
      _key_1,
      1,
      "Function definition: _input, _key_1",
    );

    let _k = 1n;
    _do_2(_input, function (_each) {
      return _k = _max_2(_k, _key_1(_each));
    });
    return _countingSort_3(_input, _key_1, _k);
  },
], [
  ["countingSort"],
  ["input"],
  "eyA6aW5wdXQgfAoJCWNvdW50aW5nU29ydChpbnB1dCwgaWRlbnRpdHkvMSwgaW5wdXQubWF4KQoJfQ==",
  function (_input) {
    return _countingSort_3(_input, _identity_1, _max_1(_input));
  },
], [
  ["heapSort"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCWxldCBoID0gSGVhcChzZWxmLCBzb3J0RnVuY3Rpb24vMik7CgkJbGV0IGwgPSBbXTsKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQlrLnRpbWVzUmVwZWF0IHsKCQkJbC5hZGQhKGgucmVtb3ZlRmlyc3QhKQoJCX07CgkJbAoJfQ==",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    let _h = _Heap_2(_self, _sortFunction_2);
    let _l = [];
    let _k = _size_1(_self);
    _timesRepeat_2(_k, function () {
      return _addInPlace_2(_l, _removeFirstInPlace_1(_h));
    });
    return _l;
  },
], [
  ["heapSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZWFwU29ydChwcmVjZWRlcy8yKQoJfQ==",
  function (_self) {
    return _heapSort_2(_self, _precedes_2);
  },
], [
  ["sort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5TGlzdC5zb3J0IQoJfQ==",
  function (_self) {
    return _sortInPlace_1(_copyList_1(_self));
  },
], [
  ["sort"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuY29weUxpc3Quc29ydCEoCgkJCXNvcnRGdW5jdGlvbi8yCgkJKQoJfQ==",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _sortInPlace_2(_copyList_1(_self), _sortFunction_2);
  },
], [
  ["stemLeafPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG5lZ2F0aXZlID0gRGljdGlvbmFyeSgpOwoJCWxldCBwb3NpdGl2ZSA9IERpY3Rpb25hcnkoKTsKCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWxldCBkID0gZWFjaC5pbnRlZ2VyRGlnaXRzOwoJCQlsZXQgcmhzID0gZC5sYXN0OwoJCQlsZXQgbGhzTGlzdCA9IChkLnNpemUgPiAxTCkuaWYgeyBkLmFsbEJ1dExhc3QgfSB7IFswTF0gfTsKCQkJbGV0IGxocyA9IGVhY2guY29weVNpZ24obGhzTGlzdC5mcm9tRGlnaXRzKDEwTCkpOwoJCQlsZXQgbWFwID0gZWFjaC5pc05lZ2F0aXZlLmlmIHsgbmVnYXRpdmUgfSB7IHBvc2l0aXZlIH07CgkJCW1hcC5hdElmUHJlc2VudElmQWJzZW50KGxocykgeyA6ZW50cnkgfAoJCQkJZW50cnkuYWRkIShyaHMpCgkJCX0gewoJCQkJbWFwLnB1dCEobGhzLCBbcmhzXSkKCQkJfQoJCX07CgkJbmVnYXRpdmUuYXNzb2NpYXRpb25zLnNvcnQgKysgcG9zaXRpdmUuYXNzb2NpYXRpb25zLnNvcnQKCX0=",
  function (_self) {
    let _negative = _Dictionary_0();
    let _positive = _Dictionary_0();
    _collect_2(_self, function (_each) {
      let _d = _integerDigits_1(_each);
      let _rhs = _last_1(_d);
      let _lhsList = _if_3(_greaterThanSign_2(_size_1(_d), 1n), function () {
        return _allButLast_1(_d);
      }, function () {
        return [0n];
      });
      let _lhs = _copySign_2(_each, _fromDigits_2(_lhsList, 10n));
      let _map = _if_3(_isNegative_1(_each), function () {
        return _negative;
      }, function () {
        return _positive;
      });
      return _atIfPresentIfAbsent_4(_map, _lhs, function (_entry) {
        return _addInPlace_2(_entry, _rhs);
      }, function () {
        return _putInPlace_3(_map, _lhs, [_rhs]);
      });
    });
    return _plusSignPlusSign_2(
      _sort_1(_associations_1(_negative)),
      _sort_1(_associations_1(_positive)),
    );
  },
]]);
_declareMethodList_3(["@Sequence"], "Sort", [[
  ["canonicalSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LmNhbm9uaWNhbFNvcnQhCgl9",
  function (_self) {
    return _canonicalSortInPlace_1(_copy_1(_self));
  },
], [
  ["canonicalSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0Q29tcGFyaW5nISgKCQkJY2Fub25pY2FsQ29tcGFyZS8yCgkJKQoJfQ==",
  function (_self) {
    return _sortComparingInPlace_2(_self, _canonicalCompare_2);
  },
], [
  ["indicesSorted"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmRpY2VzCgl9",
  function (_self) {
    return _indices_1(_self);
  },
], [
  ["isMonotonicallyIncreasing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxUcnVlKGlzRmluaXRlLzEpICYgewoJCQlzZWxmLmlzU29ydGVkQnkoaXNMZXNzT3JFcXVhbC8yKQoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(_allTrue_2(_self, _isFinite_1), function () {
      return _isSortedBy_2(_self, _isLessOrEqual_2);
    });
  },
], [
  ["isSorted"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NvcnRlZEJldHdlZW4oMSwgc2VsZi5zaXplKQoJfQ==",
  function (_self) {
    return _isSortedBetween_3(_self, 1n, _size_1(_self));
  },
], [
  ["isSorted", "isSortedBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaXNTb3J0ZWRCeUJldHdlZW4oYUZ1bmN0aW9uLzIsIDEsIHNlbGYuc2l6ZSkKCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _isSortedByBetween_4(_self, _aFunction_2, 1n, _size_1(_self));
  },
], [
  ["isSortedBetween"],
  ["self", "startIndex", "endIndex"],
  "eyA6c2VsZiA6c3RhcnRJbmRleCA6ZW5kSW5kZXggfAoJCXNlbGYuaXNTb3J0ZWRCeUJldHdlZW4ocHJlY2VkZXNPckVxdWFsLzIsIHN0YXJ0SW5kZXgsIGVuZEluZGV4KQoJfQ==",
  function (_self, _startIndex, _endIndex) {
    return _isSortedByBetween_4(
      _self,
      _precedesOrEqual_2,
      _startIndex,
      _endIndex,
    );
  },
], [
  ["isSortedByBetween"],
  ["self", "aFunction/2", "startIndex", "endIndex"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgOnN0YXJ0SW5kZXggOmVuZEluZGV4IHwKCQkoZW5kSW5kZXggPD0gc3RhcnRJbmRleCkuaWYgewoJCQl0cnVlCgkJfSB7CgkJCWxldCBwcmV2aW91c0VsZW1lbnQgPSBzZWxmW3N0YXJ0SW5kZXhdOwoJCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJCShzdGFydEluZGV4ICsgMSkudG9EbyhlbmRJbmRleCkgeyA6aW5kZXggfAoJCQkJCWxldCBlbGVtZW50ID0gc2VsZltpbmRleF07CgkJCQkJYUZ1bmN0aW9uKHByZXZpb3VzRWxlbWVudCwgZWxlbWVudCkuaWZGYWxzZSB7CgkJCQkJCWZhbHNlLnJldHVybgoJCQkJCX07CgkJCQkJcHJldmlvdXNFbGVtZW50IDo9IGVsZW1lbnQKCQkJCX07CgkJCQl0cnVlCgkJCX0KCQl9Cgl9",
  function (_self, _aFunction_2, _startIndex, _endIndex) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2, _startIndex, _endIndex",
    );

    return _if_3(
      _lessThanSignEqualsSign_2(_endIndex, _startIndex),
      function () {
        return true;
      },
      function () {
        let _previousElement = _at_2(_self, _startIndex);
        return _withReturn_1(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Function definition: _return_1",
          );

          _toDo_3(_plusSign_2(_startIndex, 1n), _endIndex, function (_index) {
            let _element = _at_2(_self, _index);
            _ifFalse_2(_aFunction_2(_previousElement, _element), function () {
              return _return_1(false);
            });
            return _previousElement = _element;
          });
          return true;
        });
      },
    );
  },
], [
  ["isStrictlyIncreasing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxUcnVlKGlzRmluaXRlLzEpICYgewoJCQlzZWxmLmlzU29ydGVkQnkoaXNMZXNzLzIpCgkJfQoJfQ==",
  function (_self) {
    return _ampersand_2(_allTrue_2(_self, _isFinite_1), function () {
      return _isSortedBy_2(_self, _isLess_2);
    });
  },
], [
  ["lexicographicCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSBvcGVyYW5kLnNpemU7CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCTEudG9EbyhuLm1pbihtKSkgeyA6aSB8CgkJCQlsZXQgYyA9IHNlbGZbaV0uY29tcGFyZShvcGVyYW5kW2ldKTsKCQkJCShjICE9IDApLmlmVHJ1ZSB7CgkJCQkJYy5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJbi5jb21wYXJlKG0pCgkJfQoJfQ==",
  function (_self, _operand) {
    let _n = _size_1(_self);
    let _m = _size_1(_operand);
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _toDo_3(1n, _min_2(_n, _m), function (_i) {
        let _c = _compare_2(_at_2(_self, _i), _at_2(_operand, _i));
        return _ifTrue_2(_exclamationMarkEqualsSign_2(_c, 0n), function () {
          return _return_1(_c);
        });
      });
      return _compare_2(_n, _m);
    });
  },
], [
  ["longestIncreasingSubsequenceList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmluY3JlYXNpbmdTdWJzZXF1ZW5jZUxpc3Quc29ydCB7IDpwIDpxIHwKCQkJcS5zaXplIDwgcC5zaXplCgkJfTsKCQlsZXQgayA9IGEuZmlyc3Quc2l6ZTsKCQlhLnRha2VXaGlsZSB7IDplYWNoIHwKCQkJZWFjaC5zaXplID0gawoJCX0ucmV2ZXJzZQoJfQ==",
  function (_self) {
    let _a = _sort_2(_increasingSubsequenceList_1(_self), function (_p, _q) {
      return _lessThanSign_2(_size_1(_q), _size_1(_p));
    });
    let _k = _size_1(_first_1(_a));
    return _reverse_1(_takeWhile_2(_a, function (_each) {
      return _equalsSign_2(_size_1(_each), _k);
    }));
  },
], [
  ["ordering"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuc29ydFdpdGhJbmRpY2VzKGFGdW5jdGlvbi8yKS5jb2xsZWN0KHZhbHVlLzEpCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _collect_2(_sortWithIndices_2(_self, _aFunction_2), _value_1);
  },
], [
  ["ordering"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcmRlcmluZyhwcmVjZWRlcy8yKQoJfQ==",
  function (_self) {
    return _ordering_2(_self, _precedes_2);
  },
], [
  ["ranking"],
  ["self", "mode"],
  "eyA6c2VsZiA6bW9kZSB8CgkJbW9kZS5jYXNlT2YoCgkJCVsKCQkJCSdGcmFjdGlvbmFsJyAtPiB7IHNlbGYucmFua2luZ0ZyYWN0aW9uYWwgfSwKCQkJCSdPcmRpbmFsJyAtPiB7IHNlbGYucmFua2luZ09yZGluYWwgfQoJCQldCgkJKQoJfQ==",
  function (_self, _mode) {
    return _caseOf_2(_mode, [
      _hyphenMinusGreaterThanSign_2("Fractional", function () {
        return _rankingFractional_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2("Ordinal", function () {
        return _rankingOrdinal_1(_self);
      }),
    ]);
  },
], [
  ["rankingFractional"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSAxOwoJCWxldCB1ID0gc2VsZi5zb3J0V2l0aEluZGljZXM7CgkJbGV0IHYgPSBbXTsKCQl1LnNwbGl0IHsgOnAgOnEgfAoJCQlwLmtleSA9IHEua2V5CgkJfS5kbyB7IDpwIHwKCQkJbGV0IGogPSBwLnNpemU7CgkJCWxldCBxID0gaS50byhpICsgaiAtIDEpLm1lYW47CgkJCWoudGltZXNSZXBlYXQgewoJCQkJdi5hZGQhKHEpCgkJCX07CgkJCWkgOj0gaSArIGoKCQl9OwoJCXYuYXRBbGwodS5jb2xsZWN0KHZhbHVlLzEpLm9yZGVyaW5nKQoJfQ==",
  function (_self) {
    let _i = 1n;
    let _u = _sortWithIndices_1(_self);
    let _v = [];
    _do_2(
      _split_2(_u, function (_p, _q) {
        return _equalsSign_2(_key_1(_p), _key_1(_q));
      }),
      function (_p) {
        let _j = _size_1(_p);
        let _q = _mean_1(_to_2(_i, _hyphenMinus_2(_plusSign_2(_i, _j), 1n)));
        _timesRepeat_2(_j, function () {
          return _addInPlace_2(_v, _q);
        });
        return _i = _plusSign_2(_i, _j);
      },
    );
    return _atAll_2(_v, _ordering_1(_collect_2(_u, _value_1)));
  },
], [
  ["rankingOrdinal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcmRlcmluZy5vcmRlcmluZwoJfQ==",
  function (_self) {
    return _ordering_1(_ordering_1(_self));
  },
], [
  ["reverseColexicographicCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jb2xleGljb2dyYXBoaWNDb21wYXJlKG9wZXJhbmQpLm5lZ2F0ZQoJfQ==",
  function (_self, _operand) {
    return _negate_1(_colexicographicCompare_2(_self, _operand));
  },
], [
  ["reverseLexicographicCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5sZXhpY29ncmFwaGljQ29tcGFyZShvcGVyYW5kKS5uZWdhdGUKCX0=",
  function (_self, _operand) {
    return _negate_1(_lexicographicCompare_2(_self, _operand));
  },
], [
  ["reverseSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnJldmVyc2VTb3J0IQoJfQ==",
  function (_self) {
    return _reverseSortInPlace_1(_copy_1(_self));
  },
], [
  ["reverseSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0QnkhKHN1Y2NlZWRzLzIpCgl9",
  function (_self) {
    return _sortByInPlace_2(_self, _succeeds_2);
  },
], [
  ["sort"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuY29weUxpc3Quc29ydCEoc29ydEZ1bmN0aW9uLzIpCgl9",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _sortInPlace_2(_copyList_1(_self), _sortFunction_2);
  },
], [
  ["sort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5TGlzdC5zb3J0IQoJfQ==",
  function (_self) {
    return _sortInPlace_1(_copyList_1(_self));
  },
], [
  ["sortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0Q29tcGFyaW5nISgKCQkJY29tcGFyZS8yCgkJKQoJfQ==",
  function (_self) {
    return _sortComparingInPlace_2(_self, _compare_2);
  },
], [
  ["sortComparingEachInPlace"],
  ["self", "functionList"],
  "eyA6c2VsZiA6ZnVuY3Rpb25MaXN0IHwKCQlsZXQgbiA9IGZ1bmN0aW9uTGlzdC5zaXplOwoJCXNlbGYuc29ydENvbXBhcmluZyEgeyA6YSA6YiB8CgkJCWxldCBhbnN3ZXIgPSAwOwoJCQlsZXQgaW5kZXggPSAxOwoJCQl7IGFuc3dlciA9IDAgJiB7IGluZGV4IDw9IG4gfSB9LndoaWxlVHJ1ZSB7CgkJCQlsZXQgZi8yID0gZnVuY3Rpb25MaXN0W2luZGV4XTsKCQkJCWxldCBjID0gZihhLCBiKTsKCQkJCWluZGV4IDo9IGluZGV4ICsgMTsKCQkJCWFuc3dlciA6PSBjCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self, _functionList) {
    let _n = _size_1(_functionList);
    return _sortComparingInPlace_2(_self, function (_a, _b) {
      let _answer = 0n;
      let _index = 1n;
      _whileTrue_2(function () {
        return _ampersand_2(_equalsSign_2(_answer, 0n), function () {
          return _lessThanSignEqualsSign_2(_index, _n);
        });
      }, function () {
        let _f_2 = _at_2(_functionList, _index);
        sl.splArityCheck(
          _f_2,
          2,
          "Initializer: _f_2",
        );
        let _c = _f_2(_a, _b);
        _index = _plusSign_2(_index, 1n);
        return _answer = _c;
      });
      return _answer;
    });
  },
], [
  ["sortOn"],
  ["self", "keyFunction/1"],
  "eyA6c2VsZiA6a2V5RnVuY3Rpb24vMSB8CgkJc2VsZi5jb3B5LnNvcnRPbiEoa2V5RnVuY3Rpb24vMSkKCX0=",
  function (_self, _keyFunction_1) {
    sl.splArityCheck(
      _keyFunction_1,
      1,
      "Function definition: _self, _keyFunction_1",
    );

    return _sortOnInPlace_2(_copy_1(_self), _keyFunction_1);
  },
], [
  ["sortOnInPlace"],
  ["self", "keyFunction/1"],
  "eyA6c2VsZiA6a2V5RnVuY3Rpb24vMSB8CgkJc2VsZi5zb3J0QnlPbiEocHJlY2VkZXMvMiwga2V5RnVuY3Rpb24vMSkKCX0=",
  function (_self, _keyFunction_1) {
    sl.splArityCheck(
      _keyFunction_1,
      1,
      "Function definition: _self, _keyFunction_1",
    );

    return _sortByOnInPlace_3(_self, _precedes_2, _keyFunction_1);
  },
], [
  ["sortWithIndices"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuaWZFbXB0eSB7CgkJCVtdCgkJfSB7CgkJCXNlbGYud2l0aEluZGV4Q29sbGVjdCB7IDplYWNoIDppbmRleCB8CgkJCQllYWNoIC0+IGluZGV4CgkJCX0uc29ydCEgeyA6cCA6cSB8CgkJCQlzb3J0RnVuY3Rpb24ocC5rZXksIHEua2V5KQoJCQl9CgkJfQoJfQ==",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _ifEmpty_3(_self, function () {
      return [];
    }, function () {
      return _sortInPlace_2(
        _withIndexCollect_2(_self, function (_each, _index) {
          return _hyphenMinusGreaterThanSign_2(_each, _index);
        }),
        function (_p, _q) {
          return _sortFunction_2(_key_1(_p), _key_1(_q));
        },
      );
    });
  },
], [
  ["sortWithIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0V2l0aEluZGljZXMocHJlY2VkZXMvMikKCX0=",
  function (_self) {
    return _sortWithIndices_2(_self, _precedes_2);
  },
], [
  ["takeSmallest"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnNvcnQuZmlyc3QoYW5JbnRlZ2VyKQoJfQ==",
  function (_self, _anInteger) {
    return _first_2(_sort_1(_self), _anInteger);
  },
]]);
_declareMethodList_3(["List", "String"], "Sort", [[
  ["canonicalCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IGEgPSBzZWxmLnNpemU7CgkJbGV0IGIgPSBvcGVyYW5kLnNpemU7CgkJbGV0IGMgPSBhLmNvbXBhcmUoYik7CgkJKGMgPSAwKS5pZiB7CgkJCXNlbGYuY29tcGFyZShvcGVyYW5kKQoJCX0gewoJCQljCgkJfQoJfQ==",
  function (_self, _operand) {
    let _a = _size_1(_self);
    let _b = _size_1(_operand);
    let _c = _compare_2(_a, _b);
    return _if_3(_equalsSign_2(_c, 0n), function () {
      return _compare_2(_self, _operand);
    }, function () {
      return _c;
    });
  },
], [
  ["canonicalOrder"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jYW5vbmljYWxDb21wYXJlKG9wZXJhbmQpLm5lZ2F0ZQoJfQ==",
  function (_self, _operand) {
    return _negate_1(_canonicalCompare_2(_self, _operand));
  },
], [
  ["canonicalPrecedes"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jYW5vbmljYWxDb21wYXJlKG9wZXJhbmQpID0gLTEKCX0=",
  function (_self, _operand) {
    return _equalsSign_2(_canonicalCompare_2(_self, _operand), -1n);
  },
], [
  ["colexicographicCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSBvcGVyYW5kLnNpemU7CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCTAudG9EbyhuLm1pbihtKSAtIDEpIHsgOmkgfAoJCQkJbGV0IGMgPSBzZWxmW24gLSBpXS5jb21wYXJlKG9wZXJhbmRbbSAtIGldKTsKCQkJCShjICE9IDApLmlmVHJ1ZSB7CgkJCQkJYy5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJbi5jb21wYXJlKG0pCgkJfQoJfQ==",
  function (_self, _operand) {
    let _n = _size_1(_self);
    let _m = _size_1(_operand);
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _toDo_3(0n, _hyphenMinus_2(_min_2(_n, _m), 1n), function (_i) {
        let _c = _compare_2(
          _at_2(_self, _hyphenMinus_2(_n, _i)),
          _at_2(_operand, _hyphenMinus_2(_m, _i)),
        );
        return _ifTrue_2(_exclamationMarkEqualsSign_2(_c, 0n), function () {
          return _return_1(_c);
        });
      });
      return _compare_2(_n, _m);
    });
  },
], [
  ["lexicographicOrder"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5sZXhpY29ncmFwaGljQ29tcGFyZShvcGVyYW5kKS5uZWdhdGUKCX0=",
  function (_self, _operand) {
    return _negate_1(_lexicographicCompare_2(_self, _operand));
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["colexicographicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LmNvbGV4aWNvZ3JhcGhpY1NvcnQhCgl9",
  function (_self) {
    return _colexicographicSortInPlace_1(_copy_1(_self));
  },
], [
  ["colexicographicSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0Q29tcGFyaW5nISgKCQkJY29sZXhpY29ncmFwaGljQ29tcGFyZS8yCgkJKQoJfQ==",
  function (_self) {
    return _sortComparingInPlace_2(_self, _colexicographicCompare_2);
  },
], [
  ["gradedColexicographicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5jb2xsZWN0KHJldmVyc2VTb3J0LzEpCgkJLnNvcnRDb21wYXJpbmdFYWNoISgKCQkJWwoJCQkJc3VtLzEuY29tcGFyZU9uLAoJCQkJc2l6ZS8xLmNvbXBhcmVPbiwKCQkJCWNvbGV4aWNvZ3JhcGhpY0NvbXBhcmUvMgoJCQldCgkJKQoJfQ==",
  function (_self) {
    return _sortComparingEachInPlace_2(_collect_2(_self, _reverseSort_1), [
      _compareOn_1(_sum_1),
      _compareOn_1(_size_1),
      _colexicographicCompare_2,
    ]);
  },
], [
  ["gradedLexicographicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5jb2xsZWN0KHJldmVyc2VTb3J0LzEpCgkJLnNvcnRDb21wYXJpbmdFYWNoISgKCQkJWwoJCQkJc3VtLzEuY29tcGFyZU9uLAoJCQkJbGV4aWNvZ3JhcGhpY0NvbXBhcmUvMgoJCQldCgkJKQoJfQ==",
  function (_self) {
    return _sortComparingEachInPlace_2(_collect_2(_self, _reverseSort_1), [
      _compareOn_1(_sum_1),
      _lexicographicCompare_2,
    ]);
  },
], [
  ["gradedReflectedColexicographicSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5jb2xsZWN0IShzb3J0IS8xKQoJCS5zb3J0Q29tcGFyaW5nRWFjaCEoCgkJCVsKCQkJCXN1bS8xLmNvbXBhcmVPbiwKCQkJCXNpemUvMS5jb21wYXJlT24sCgkJCQlsZXhpY29ncmFwaGljQ29tcGFyZS8yCgkJCV0KCQkpCgl9",
  function (_self) {
    return _sortComparingEachInPlace_2(
      _collectInPlace_2(_self, _sortInPlace_1),
      [_compareOn_1(_sum_1), _compareOn_1(_size_1), _lexicographicCompare_2],
    );
  },
], [
  ["gradedReflectedLexicographicSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5jb2xsZWN0IShzb3J0IS8xKQoJCS5zb3J0Q29tcGFyaW5nRWFjaCEoCgkJCVsKCQkJCXN1bS8xLmNvbXBhcmVPbiwKCQkJCWNvbGV4aWNvZ3JhcGhpY0NvbXBhcmUvMgoJCQldCgkJKQoJfQ==",
  function (_self) {
    return _sortComparingEachInPlace_2(
      _collectInPlace_2(_self, _sortInPlace_1),
      [_compareOn_1(_sum_1), _colexicographicCompare_2],
    );
  },
], [
  ["gradedReverseLexicographicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5jb2xsZWN0IShyZXZlcnNlU29ydC8xKQoJCS5zb3J0Q29tcGFyaW5nRWFjaCEoCgkJCVsKCQkJCXN1bS8xLmNvbXBhcmVPbiwKCQkJCXJldmVyc2VMZXhpY29ncmFwaGljQ29tcGFyZS8yCgkJCV0KCQkpCgl9",
  function (_self) {
    return _sortComparingEachInPlace_2(
      _collectInPlace_2(_self, _reverseSort_1),
      [_compareOn_1(_sum_1), _reverseLexicographicCompare_2],
    );
  },
], [
  ["lexicographicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LmxleGljb2dyYXBoaWNTb3J0IQoJfQ==",
  function (_self) {
    return _lexicographicSortInPlace_1(_copy_1(_self));
  },
], [
  ["lexicographicSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0Q29tcGFyaW5nISgKCQkJbGV4aWNvZ3JhcGhpY0NvbXBhcmUvMgoJCSkKCX0=",
  function (_self) {
    return _sortComparingInPlace_2(_self, _lexicographicCompare_2);
  },
], [
  ["localeSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LmxvY2FsZVNvcnQhCgl9",
  function (_self) {
    return _localeSortInPlace_1(_copy_1(_self));
  },
], [
  ["localeSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0Q29tcGFyaW5nISgKCQkJbG9jYWxlQ29tcGFyZS8yCgkJKQoJfQ==",
  function (_self) {
    return _sortComparingInPlace_2(_self, _localeCompare_2);
  },
], [
  ["naturalSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5Lm5hdHVyYWxTb3J0IQoJfQ==",
  function (_self) {
    return _naturalSortInPlace_1(_copy_1(_self));
  },
], [
  ["naturalSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0Q29tcGFyaW5nISgKCQkJbmF0dXJhbENvbXBhcmUvMgoJCSkKCX0=",
  function (_self) {
    return _sortComparingInPlace_2(_self, _naturalCompare_2);
  },
], [
  ["reflectedColexicographicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xleGljb2dyYXBoaWNTb3J0LmNvbGxlY3QocmV2ZXJzZS8xKQoJfQ==",
  function (_self) {
    return _collect_2(_colexicographicSort_1(_self), _reverse_1);
  },
], [
  ["reflectedLexicographicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sZXhpY29ncmFwaGljU29ydC5jb2xsZWN0KHJldmVyc2UvMSkKCX0=",
  function (_self) {
    return _collect_2(_lexicographicSort_1(_self), _reverse_1);
  },
], [
  ["reverseColexicographicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnJldmVyc2VDb2xleGljb2dyYXBoaWNTb3J0IQoJfQ==",
  function (_self) {
    return _reverseColexicographicSortInPlace_1(_copy_1(_self));
  },
], [
  ["reverseColexicographicSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0Q29tcGFyaW5nISgKCQkJcmV2ZXJzZUNvbGV4aWNvZ3JhcGhpY0NvbXBhcmUvMgoJCSkKCX0=",
  function (_self) {
    return _sortComparingInPlace_2(_self, _reverseColexicographicCompare_2);
  },
], [
  ["reverseLexicographicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnJldmVyc2VMZXhpY29ncmFwaGljU29ydCEKCX0=",
  function (_self) {
    return _reverseLexicographicSortInPlace_1(_copy_1(_self));
  },
], [
  ["reverseLexicographicSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0Q29tcGFyaW5nISgKCQkJcmV2ZXJzZUxleGljb2dyYXBoaWNDb21wYXJlLzIKCQkpCgl9",
  function (_self) {
    return _sortComparingInPlace_2(_self, _reverseLexicographicCompare_2);
  },
], [
  ["reverseReflectedColexicographicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXZlcnNlQ29sZXhpY29ncmFwaGljU29ydC5jb2xsZWN0KHJldmVyc2UvMSkKCX0=",
  function (_self) {
    return _collect_2(_reverseColexicographicSort_1(_self), _reverse_1);
  },
], [
  ["reverseReflectedLexicographicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXZlcnNlTGV4aWNvZ3JhcGhpY1NvcnQuY29sbGVjdChyZXZlcnNlLzEpCgl9",
  function (_self) {
    return _collect_2(_reverseLexicographicSort_1(_self), _reverse_1);
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["bubbleSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LmJ1YmJsZVNvcnQhCgl9",
  function (_self) {
    return _bubbleSortInPlace_1(_copy_1(_self));
  },
], [
  ["bubbleSortInPlace"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuYnViYmxlU29ydFdpdGhNb25pdG9yKHNvcnRGdW5jdGlvbi8yLCBuaWwuY29uc3RhbnQpCgl9",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _bubbleSortWithMonitor_3(_self, _sortFunction_2, _constant_1(null));
  },
], [
  ["bubbleSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5idWJibGVTb3J0IShpc0xlc3MvMikKCX0=",
  function (_self) {
    return _bubbleSortInPlace_2(_self, _isLess_2);
  },
], [
  ["bubbleSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQlidWJibGVTb3J0V2l0aE1vbml0b3IvMgoJCSkKCX0=",
  function (_self) {
    return _sortTracingState_2(_self, _bubbleSortWithMonitor_2);
  },
], [
  ["bubbleSortWithMonitor"],
  ["self", "sortFunction/2", "monitorFunction/1"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgOm1vbml0b3JGdW5jdGlvbi8xIHwKCQlsZXQgbiA9IHNlbGYuc2l6ZSAtIDE7CgkJbGV0IGlzU29ydGVkID0gZmFsc2U7CgkJeyBpc1NvcnRlZCB9LndoaWxlRmFsc2UgewoJCQlsZXQgdCA9IDE7CgkJCTEudG9EbyhuKSB7IDpqIHwKCQkJCXNvcnRGdW5jdGlvbihzZWxmW2ogKyAxXSwgc2VsZltqXSkuaWZUcnVlIHsKCQkJCQlzZWxmLnN3YXBXaXRoIShqLCBqICsgMSk7CgkJCQkJbW9uaXRvckZ1bmN0aW9uKHNlbGYpOwoJCQkJCXQgOj0gagoJCQkJfQoJCQl9OwoJCQlpc1NvcnRlZCA6PSB0ID0gMTsKCQkJbiA6PSB0CgkJfTsKCQlzZWxmCgl9",
  function (_self, _sortFunction_2, _monitorFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );

    let _n = _hyphenMinus_2(_size_1(_self), 1n);
    let _isSorted = false;
    _whileFalse_2(function () {
      return _isSorted;
    }, function () {
      let _t = 1n;
      _toDo_3(1n, _n, function (_j) {
        return _ifTrue_2(
          _sortFunction_2(_at_2(_self, _plusSign_2(_j, 1n)), _at_2(_self, _j)),
          function () {
            _swapWithInPlace_3(_self, _j, _plusSign_2(_j, 1n));
            _monitorFunction_1(_self);
            return _t = _j;
          },
        );
      });
      _isSorted = _equalsSign_2(_t, 1n);
      return _n = _t;
    });
    return _self;
  },
], [
  ["bubbleSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCXNlbGYuYnViYmxlU29ydFdpdGhNb25pdG9yKGlzTGVzcy8yLCBtb25pdG9yRnVuY3Rpb24vMSkKCX0=",
  function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    );

    return _bubbleSortWithMonitor_3(_self, _isLess_2, _monitorFunction_1);
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["insertionSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5Lmluc2VydGlvblNvcnQhCgl9",
  function (_self) {
    return _insertionSortInPlace_1(_copy_1(_self));
  },
], [
  ["insertionSortInPlace"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuaW5zZXJ0aW9uU29ydFdpdGhNb25pdG9yKHNvcnRGdW5jdGlvbi8yLCBuaWwuY29uc3RhbnQpCgl9",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _insertionSortWithMonitor_3(
      _self,
      _sortFunction_2,
      _constant_1(null),
    );
  },
], [
  ["insertionSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnNlcnRpb25Tb3J0IShpc0xlc3MvMikKCX0=",
  function (_self) {
    return _insertionSortInPlace_2(_self, _isLess_2);
  },
], [
  ["insertionSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQlpbnNlcnRpb25Tb3J0V2l0aE1vbml0b3IvMgoJCSkKCX0=",
  function (_self) {
    return _sortTracingState_2(_self, _insertionSortWithMonitor_2);
  },
], [
  ["insertionSortWithMonitor"],
  ["self", "sortFunction/2", "monitorFunction/1"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgOm1vbml0b3JGdW5jdGlvbi8xIHwKCQlsZXQgbiA9IHNlbGYuc2l6ZTsKCQkyLnRvRG8obikgeyA6aSB8CgkJCTEudG9EbyhpKSB7IDpqIHwKCQkJCXNvcnRGdW5jdGlvbihzZWxmW2ldLCBzZWxmW2pdKS5pZlRydWUgewoJCQkJCWxldCB4ID0gc2VsZi5yZW1vdmVBdCEoaSk7CgkJCQkJc2VsZi5pbnNlcnRBdCEoeCwgaik7CgkJCQkJbW9uaXRvckZ1bmN0aW9uKHNlbGYpCgkJCQl9CgkJCX0KCQl9OwoJCXNlbGYKCX0=",
  function (_self, _sortFunction_2, _monitorFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );

    let _n = _size_1(_self);
    _toDo_3(2n, _n, function (_i) {
      return _toDo_3(1n, _i, function (_j) {
        return _ifTrue_2(
          _sortFunction_2(_at_2(_self, _i), _at_2(_self, _j)),
          function () {
            let _x = _removeAtInPlace_2(_self, _i);
            _insertAtInPlace_3(_self, _x, _j);
            return _monitorFunction_1(_self);
          },
        );
      });
    });
    return _self;
  },
], [
  ["insertionSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCXNlbGYuaW5zZXJ0aW9uU29ydFdpdGhNb25pdG9yKGlzTGVzcy8yLCBtb25pdG9yRnVuY3Rpb24vMSkKCX0=",
  function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    );

    return _insertionSortWithMonitor_3(_self, _isLess_2, _monitorFunction_1);
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["shellSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnNoZWxsU29ydCEKCX0=",
  function (_self) {
    return _shellSortInPlace_1(_copy_1(_self));
  },
], [
  ["shellSortInPlace"],
  ["self", "t", "sortFunction/2"],
  "eyA6c2VsZiA6dCA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuc2hlbGxTb3J0V2l0aE1vbml0b3IodCwgc29ydEZ1bmN0aW9uLzIsIG5pbC5jb25zdGFudCkKCX0=",
  function (_self, _t, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _t, _sortFunction_2",
    );

    return _shellSortWithMonitor_4(
      _self,
      _t,
      _sortFunction_2,
      _constant_1(null),
    );
  },
], [
  ["shellSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGVsbFNvcnQhKFs1LCAzLCAxXSwgaXNMZXNzLzIpCgl9",
  function (_self) {
    return _shellSortInPlace_3(_self, [5n, 3n, 1n], _isLess_2);
  },
], [
  ["shellSortMatrix"],
  ["self", "t"],
  "eyA6c2VsZiA6dCB8CgkJbGV0IG0gPSBbc2VsZi5jb3B5XTsKCQlzZWxmLnNoZWxsU29ydFdpdGhNb25pdG9yKHQsIGlzTGVzcy8yKSB7IDp4IHwKCQkJbS5hZGQhKHguY29weSkKCQl9OwoJCW0KCX0=",
  function (_self, _t) {
    let _m = [_copy_1(_self)];
    _shellSortWithMonitor_4(_self, _t, _isLess_2, function (_x) {
      return _addInPlace_2(_m, _copy_1(_x));
    });
    return _m;
  },
], [
  ["shellSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGVsbFNvcnRNYXRyaXgoWzUsIDMsIDFdKQoJfQ==",
  function (_self) {
    return _shellSortMatrix_2(_self, [5n, 3n, 1n]);
  },
], [
  ["shellSortWithMonitor"],
  ["self", "t", "sortFunction/2", "monitorFunction/1"],
  "eyA6c2VsZiA6dCA6c29ydEZ1bmN0aW9uLzIgOm1vbml0b3JGdW5jdGlvbi8xIHwKCQlsZXQgbiA9IHNlbGYuc2l6ZTsKCQl0LmRvIHsgOmggfAoJCQkoaCArIDEpLnRvRG8obikgeyA6aiB8CgkJCQlsZXQgaSA9IGogLSBoOwoJCQkJbGV0IHIgPSBzZWxmW2pdOwoJCQkJbGV0IGNvbnRpbnVlID0gdHJ1ZTsKCQkJCXsgY29udGludWUgJiB7IGkgPiAwIH0gfS53aGlsZVRydWUgewoJCQkJCXNvcnRGdW5jdGlvbihyLCBzZWxmW2ldKS5pZiB7CgkJCQkJCXNlbGYuc3dhcFdpdGghKGksIGkgKyBoKTsKCQkJCQkJaSA6PSBpIC0gaDsKCQkJCQkJbW9uaXRvckZ1bmN0aW9uKHNlbGYpCgkJCQkJfSB7CgkJCQkJCWNvbnRpbnVlIDo9IGZhbHNlCgkJCQkJfQoJCQkJfTsKCQkJCXNlbGZbaSArIGhdIDo9IHIKCQkJfQoJCX07CgkJc2VsZgoJfQ==",
  function (_self, _t, _sortFunction_2, _monitorFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _t, _sortFunction_2, _monitorFunction_1",
    );
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _t, _sortFunction_2, _monitorFunction_1",
    );

    let _n = _size_1(_self);
    _do_2(_t, function (_h) {
      return _toDo_3(_plusSign_2(_h, 1n), _n, function (_j) {
        let _i = _hyphenMinus_2(_j, _h);
        let _r = _at_2(_self, _j);
        let _continue = true;
        _whileTrue_2(function () {
          return _ampersand_2(_continue, function () {
            return _greaterThanSign_2(_i, 0n);
          });
        }, function () {
          return _if_3(_sortFunction_2(_r, _at_2(_self, _i)), function () {
            _swapWithInPlace_3(_self, _i, _plusSign_2(_i, _h));
            _i = _hyphenMinus_2(_i, _h);
            return _monitorFunction_1(_self);
          }, function () {
            return _continue = false;
          });
        });
        return _putInPlace_3(_self, _plusSign_2(_i, _h), _r);
      });
    });
    return _self;
  },
], [
  ["shellSortWithMonitor"],
  ["self", "t", "monitorFunction/1"],
  "eyA6c2VsZiA6dCA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCXNlbGYuc2hlbGxTb3J0V2l0aE1vbml0b3IodCwgaXNMZXNzLzIsIG1vbml0b3JGdW5jdGlvbi8xKQoJfQ==",
  function (_self, _t, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _t, _monitorFunction_1",
    );

    return _shellSortWithMonitor_4(_self, _t, _isLess_2, _monitorFunction_1);
  },
], [
  ["shellSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCXNlbGYuc2hlbGxTb3J0V2l0aE1vbml0b3IoWzUsIDMsIDFdLCBpc0xlc3MvMiwgbW9uaXRvckZ1bmN0aW9uLzEpCgl9",
  function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    );

    return _shellSortWithMonitor_4(
      _self,
      [5n, 3n, 1n],
      _isLess_2,
      _monitorFunction_1,
    );
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["combSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LmNvbWJTb3J0IQoJfQ==",
  function (_self) {
    return _combSortInPlace_1(_copy_1(_self));
  },
], [
  ["combSortInPlace"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuY29tYlNvcnRXaXRoTW9uaXRvcihzb3J0RnVuY3Rpb24vMiwgbmlsLmNvbnN0YW50KQoJfQ==",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _combSortWithMonitor_3(_self, _sortFunction_2, _constant_1(null));
  },
], [
  ["combSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21iU29ydCEoaXNMZXNzLzIpCgl9",
  function (_self) {
    return _combSortInPlace_2(_self, _isLess_2);
  },
], [
  ["combSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQljb21iU29ydFdpdGhNb25pdG9yLzIKCQkpCgl9",
  function (_self) {
    return _sortTracingState_2(_self, _combSortWithMonitor_2);
  },
], [
  ["combSortWithMonitor"],
  ["self", "sortFunction/2", "monitorFunction/1"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgOm1vbml0b3JGdW5jdGlvbi8xIHwKCQlsZXQgbiA9IHNlbGYuc2l6ZTsKCQlsZXQgZ2FwID0gbjsKCQlsZXQgY29udGludWUgPSB0cnVlOwoJCXsgY29udGludWUgfS53aGlsZVRydWUgewoJCQlsZXQgc3dhcHMgPSBmYWxzZTsKCQkJZ2FwIDo9IChnYXAgLyAxLjI1KS5mbG9vcjsKCQkJMS50b0RvKG4gLSBnYXApIHsgOmkgfAoJCQkJc29ydEZ1bmN0aW9uKHNlbGZbaSArIGdhcF0sIHNlbGZbaV0pLmlmVHJ1ZSB7CgkJCQkJc2VsZi5zd2FwV2l0aCEoaSwgaSArIGdhcCk7CgkJCQkJbW9uaXRvckZ1bmN0aW9uKHNlbGYpOwoJCQkJCXN3YXBzIDo9IHRydWUKCQkJCX0KCQkJfTsKCQkJKHN3YXBzLm5vdCAmIHsgZ2FwIDw9IDEgfSkuaWZUcnVlIHsKCQkJCWNvbnRpbnVlIDo9IGZhbHNlCgkJCX0KCQl9OwoJCXNlbGYKCX0=",
  function (_self, _sortFunction_2, _monitorFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );

    let _n = _size_1(_self);
    let _gap = _n;
    let _continue = true;
    _whileTrue_2(function () {
      return _continue;
    }, function () {
      let _swaps = false;
      _gap = _floor_1(_solidus_2(_gap, 1.25));
      _toDo_3(1n, _hyphenMinus_2(_n, _gap), function (_i) {
        return _ifTrue_2(
          _sortFunction_2(
            _at_2(_self, _plusSign_2(_i, _gap)),
            _at_2(_self, _i),
          ),
          function () {
            _swapWithInPlace_3(_self, _i, _plusSign_2(_i, _gap));
            _monitorFunction_1(_self);
            return _swaps = true;
          },
        );
      });
      return _ifTrue_2(
        _ampersand_2(_not_1(_swaps), function () {
          return _lessThanSignEqualsSign_2(_gap, 1n);
        }),
        function () {
          return _continue = false;
        },
      );
    });
    return _self;
  },
], [
  ["combSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCXNlbGYuY29tYlNvcnRXaXRoTW9uaXRvcihpc0xlc3MvMiwgbW9uaXRvckZ1bmN0aW9uLzEpCgl9",
  function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    );

    return _combSortWithMonitor_3(_self, _isLess_2, _monitorFunction_1);
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["selectionSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnNlbGVjdGlvblNvcnQhCgl9",
  function (_self) {
    return _selectionSortInPlace_1(_copy_1(_self));
  },
], [
  ["selectionSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZWxlY3Rpb25Tb3J0V2l0aE1vbml0b3IobmlsLmNvbnN0YW50KQoJfQ==",
  function (_self) {
    return _selectionSortWithMonitor_2(_self, _constant_1(null));
  },
], [
  ["selectionSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQlzZWxlY3Rpb25Tb3J0V2l0aE1vbml0b3IvMgoJCSkKCX0=",
  function (_self) {
    return _sortTracingState_2(_self, _selectionSortWithMonitor_2);
  },
], [
  ["selectionSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCWxldCBuID0gc2VsZi5zaXplOwoJCW4udG9CeURvKDEsIC0xKSB7IDpqIHwKCQkJbGV0IG0gPSBzZWxmLmluZGV4T2Yoc2VsZi5tYXhGcm9tVG8oMSwgaikpOwoJCQkobSAhPSBqKS5pZlRydWUgewoJCQkJc2VsZi5zd2FwV2l0aCEoaiwgbSk7CgkJCQltb25pdG9yRnVuY3Rpb24oc2VsZikKCQkJfQoJCX07CgkJc2VsZgoJfQ==",
  function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    );

    let _n = _size_1(_self);
    _toByDo_4(_n, 1n, -1n, function (_j) {
      let _m = _indexOf_2(_self, _maxFromTo_3(_self, 1n, _j));
      return _ifTrue_2(_exclamationMarkEqualsSign_2(_m, _j), function () {
        _swapWithInPlace_3(_self, _j, _m);
        return _monitorFunction_1(_self);
      });
    });
    return _self;
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["cycleSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LmN5Y2xlU29ydCEKCX0=",
  function (_self) {
    return _cycleSortInPlace_1(_copy_1(_self));
  },
], [
  ["cycleSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jeWNsZVNvcnRXaXRoTW9uaXRvcihuaWwuY29uc3RhbnQpCgl9",
  function (_self) {
    return _cycleSortWithMonitor_2(_self, _constant_1(null));
  },
], [
  ["cycleSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQljeWNsZVNvcnRXaXRoTW9uaXRvci8yCgkJKQoJfQ==",
  function (_self) {
    return _sortTracingState_2(_self, _cycleSortWithMonitor_2);
  },
], [
  ["cycleSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCXNlbGYuaXNQZXJtdXRhdGlvbkxpc3QuaWZGYWxzZSB7CgkJCXNlbGYuZXJyb3IoJ2N5Y2xlU29ydDogbm90IHBlcm11dGF0aW9uIGxpc3QnKQoJCX07CgkJMS50b0RvKHNlbGYuc2l6ZSkgeyA6aSB8CgkJCShpICE9IHNlbGZbaV0pLmlmVHJ1ZSB7CgkJCQlsZXQgbiA9IGk7CgkJCQlsZXQgY29udGludWUgPSB0cnVlOwoJCQkJbGV0IHkgPSBuaWw7CgkJCQl7IGNvbnRpbnVlIH0ud2hpbGVUcnVlIHsKCQkJCQlsZXQgeCA9IHNlbGZbbl07CgkJCQkJc2VsZltuXSA6PSAobiAhPSBpKS5pZiB7IHkgfSB7IG5pbCB9IDsKCQkJCQltb25pdG9yRnVuY3Rpb24oc2VsZik7CgkJCQkJeSA6PSB4OwoJCQkJCW4gOj0geTsKCQkJCQkobiA9IGkpLmlmVHJ1ZSB7CgkJCQkJCXNlbGZbbl0gOj0geTsKCQkJCQkJbW9uaXRvckZ1bmN0aW9uKHNlbGYpOwoJCQkJCQljb250aW51ZSA6PSBmYWxzZQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJc2VsZgoJfQ==",
  function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    );

    _ifFalse_2(_isPermutationList_1(_self), function () {
      return _error_2(_self, "cycleSort: not permutation list");
    });
    _toDo_3(1n, _size_1(_self), function (_i) {
      return _ifTrue_2(
        _exclamationMarkEqualsSign_2(_i, _at_2(_self, _i)),
        function () {
          let _n = _i;
          let _continue = true;
          let _y = null;
          return _whileTrue_2(function () {
            return _continue;
          }, function () {
            let _x = _at_2(_self, _n);
            _putInPlace_3(
              _self,
              _n,
              _if_3(_exclamationMarkEqualsSign_2(_n, _i), function () {
                return _y;
              }, function () {
                return null;
              }),
            );
            _monitorFunction_1(_self);
            _y = _x;
            _n = _y;
            return _ifTrue_2(_equalsSign_2(_n, _i), function () {
              _putInPlace_3(_self, _n, _y);
              _monitorFunction_1(_self);
              return _continue = false;
            });
          });
        },
      );
    });
    return _self;
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["bitonicMergeWithMonitor"],
  ["a", "low", "count", "direction", "sortFunction/2", "monitorFunction/1"],
  "eyA6YSA6bG93IDpjb3VudCA6ZGlyZWN0aW9uIDpzb3J0RnVuY3Rpb24vMiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCShjb3VudCA+IDFMKS5pZlRydWUgewoJCQlsZXQgayA9IGNvdW50IC8vIDJMOwoJCQlsb3cudG9Ebyhsb3cgKyBrIC0gMUwpIHsgOmkgfAoJCQkJKAoJCQkJCWRpcmVjdGlvbiA9IDFMICYgewoJCQkJCQlzb3J0RnVuY3Rpb24oYVtpICsga10sIGFbaV0pCgkJCQkJfSB8IHsKCQkJCQkJZGlyZWN0aW9uID0gMEwgJiB7CgkJCQkJCQlzb3J0RnVuY3Rpb24oYVtpXSwgYVtpICsga10pCgkJCQkJCX0KCQkJCQl9CgkJCQkpLmlmVHJ1ZSB7CgkJCQkJYS5zd2FwV2l0aCEoaSwgaSArIGspOwoJCQkJCW1vbml0b3JGdW5jdGlvbihhKQoJCQkJfQoJCQl9OwoJCQliaXRvbmljTWVyZ2VXaXRoTW9uaXRvcihhLCBsb3csIGssIGRpcmVjdGlvbiwgc29ydEZ1bmN0aW9uLzIsIG1vbml0b3JGdW5jdGlvbi8xKTsKCQkJYml0b25pY01lcmdlV2l0aE1vbml0b3IoYSwgbG93ICsgaywgaywgZGlyZWN0aW9uLCBzb3J0RnVuY3Rpb24vMiwgbW9uaXRvckZ1bmN0aW9uLzEpCgkJfQoJfQ==",
  function (_a, _low, _count, _direction, _sortFunction_2, _monitorFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _a, _low, _count, _direction, _sortFunction_2, _monitorFunction_1",
    );
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _a, _low, _count, _direction, _sortFunction_2, _monitorFunction_1",
    );

    return _ifTrue_2(_greaterThanSign_2(_count, 1n), function () {
      let _k = _solidusSolidus_2(_count, 2n);
      _toDo_3(_low, _hyphenMinus_2(_plusSign_2(_low, _k), 1n), function (_i) {
        return _ifTrue_2(
          _verticalLine_2(
            _ampersand_2(_equalsSign_2(_direction, 1n), function () {
              return _sortFunction_2(
                _at_2(_a, _plusSign_2(_i, _k)),
                _at_2(_a, _i),
              );
            }),
            function () {
              return _ampersand_2(_equalsSign_2(_direction, 0n), function () {
                return _sortFunction_2(
                  _at_2(_a, _i),
                  _at_2(_a, _plusSign_2(_i, _k)),
                );
              });
            },
          ),
          function () {
            _swapWithInPlace_3(_a, _i, _plusSign_2(_i, _k));
            return _monitorFunction_1(_a);
          },
        );
      });
      _bitonicMergeWithMonitor_6(
        _a,
        _low,
        _k,
        _direction,
        _sortFunction_2,
        _monitorFunction_1,
      );
      return _bitonicMergeWithMonitor_6(
        _a,
        _plusSign_2(_low, _k),
        _k,
        _direction,
        _sortFunction_2,
        _monitorFunction_1,
      );
    });
  },
], [
  ["bitonicSort"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuY29weS5iaXRvbmljU29ydCEoc29ydEZ1bmN0aW9uLzIpCgl9",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _bitonicSortInPlace_2(_copy_1(_self), _sortFunction_2);
  },
], [
  ["bitonicSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LmJpdG9uaWNTb3J0IQoJfQ==",
  function (_self) {
    return _bitonicSortInPlace_1(_copy_1(_self));
  },
], [
  ["bitonicSortInPlace"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuYml0b25pY1NvcnRXaXRoTW9uaXRvcihzb3J0RnVuY3Rpb24vMiwgbmlsLmNvbnN0YW50KQoJfQ==",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _bitonicSortWithMonitor_3(_self, _sortFunction_2, _constant_1(null));
  },
], [
  ["bitonicSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iaXRvbmljU29ydCEoaXNMZXNzLzIpCgl9",
  function (_self) {
    return _bitonicSortInPlace_2(_self, _isLess_2);
  },
], [
  ["bitonicSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQliaXRvbmljU29ydFdpdGhNb25pdG9yLzIKCQkpCgl9",
  function (_self) {
    return _sortTracingState_2(_self, _bitonicSortWithMonitor_2);
  },
], [
  ["bitonicSortWithMonitor"],
  ["a", "low", "count", "direction", "sortFunction/2", "monitorFunction/1"],
  "eyA6YSA6bG93IDpjb3VudCA6ZGlyZWN0aW9uIDpzb3J0RnVuY3Rpb24vMiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCShjb3VudCA+IDFMKS5pZlRydWUgewoJCQlsZXQgayA9IGNvdW50IC8vIDJMOwoJCQliaXRvbmljU29ydFdpdGhNb25pdG9yKGEsIGxvdywgaywgMUwsIHNvcnRGdW5jdGlvbi8yLCBtb25pdG9yRnVuY3Rpb24vMSk7CgkJCWJpdG9uaWNTb3J0V2l0aE1vbml0b3IoYSwgbG93ICsgaywgaywgMEwsIHNvcnRGdW5jdGlvbi8yLCBtb25pdG9yRnVuY3Rpb24vMSk7CgkJCWJpdG9uaWNNZXJnZVdpdGhNb25pdG9yKGEsIGxvdywgY291bnQsIGRpcmVjdGlvbiwgc29ydEZ1bmN0aW9uLzIsIG1vbml0b3JGdW5jdGlvbi8xKQoJCX0KCX0=",
  function (_a, _low, _count, _direction, _sortFunction_2, _monitorFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _a, _low, _count, _direction, _sortFunction_2, _monitorFunction_1",
    );
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _a, _low, _count, _direction, _sortFunction_2, _monitorFunction_1",
    );

    return _ifTrue_2(_greaterThanSign_2(_count, 1n), function () {
      let _k = _solidusSolidus_2(_count, 2n);
      _bitonicSortWithMonitor_6(
        _a,
        _low,
        _k,
        1n,
        _sortFunction_2,
        _monitorFunction_1,
      );
      _bitonicSortWithMonitor_6(
        _a,
        _plusSign_2(_low, _k),
        _k,
        0n,
        _sortFunction_2,
        _monitorFunction_1,
      );
      return _bitonicMergeWithMonitor_6(
        _a,
        _low,
        _count,
        _direction,
        _sortFunction_2,
        _monitorFunction_1,
      );
    });
  },
], [
  ["bitonicSortWithMonitor"],
  ["a", "sortFunction/2", "monitorFunction/1"],
  "eyA6YSA6c29ydEZ1bmN0aW9uLzIgOm1vbml0b3JGdW5jdGlvbi8xIHwKCQlsZXQgbiA9IGEuc2l6ZTsKCQluLmlzUG93ZXJPZlR3by5pZiB7CgkJCWJpdG9uaWNTb3J0V2l0aE1vbml0b3IoYSwgMUwsIGEuc2l6ZSwgMUwsIHNvcnRGdW5jdGlvbi8yLCBtb25pdG9yRnVuY3Rpb24vMSk7CgkJCWEKCQl9IHsKCQkJYS5lcnJvcignYml0b25pY1NvcnQ6IHNpemUgbXVzdCBiZSBwb3dlciBvZiB0d28nKQoJCX0KCX0=",
  function (_a, _sortFunction_2, _monitorFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _a, _sortFunction_2, _monitorFunction_1",
    );
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _a, _sortFunction_2, _monitorFunction_1",
    );

    let _n = _size_1(_a);
    return _if_3(_isPowerOfTwo_1(_n), function () {
      _bitonicSortWithMonitor_6(
        _a,
        1n,
        _size_1(_a),
        1n,
        _sortFunction_2,
        _monitorFunction_1,
      );
      return _a;
    }, function () {
      return _error_2(_a, "bitonicSort: size must be power of two");
    });
  },
], [
  ["bitonicSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCXNlbGYuYml0b25pY1NvcnRXaXRoTW9uaXRvcihpc0xlc3MvMiwgbW9uaXRvckZ1bmN0aW9uLzEpCgl9",
  function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    );

    return _bitonicSortWithMonitor_3(_self, _isLess_2, _monitorFunction_1);
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["radixSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnJhZGl4U29ydCEKCX0=",
  function (_self) {
    return _radixSortInPlace_1(_copy_1(_self));
  },
], [
  ["radixSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYWRpeFNvcnRXaXRoTW9uaXRvcihuaWwuY29uc3RhbnQpCgl9",
  function (_self) {
    return _radixSortWithMonitor_2(_self, _constant_1(null));
  },
], [
  ["radixSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQlyYWRpeFNvcnRXaXRoTW9uaXRvci8yCgkJKQoJfQ==",
  function (_self) {
    return _sortTracingState_2(_self, _radixSortWithMonitor_2);
  },
], [
  ["radixSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCWxldCBzaGlmdCA9IDE7CgkJeyBzZWxmLmlzU29ydGVkIH0ud2hpbGVGYWxzZSB7CgkJCWxldCB6ZXJvZXMgPSBbXTsKCQkJbGV0IG9uZXMgPSBbXTsKCQkJbGV0IGNvbnRpbnVlID0gdHJ1ZTsKCQkJbGV0IG8gPSBzZWxmLmNvcHk7CgkJCXsgY29udGludWUgJiB7IG8uc2l6ZSAhPSAwIH0gfS53aGlsZVRydWUgewoJCQkJbGV0IGl0ZW0gPSBvLnJlbW92ZUZpcnN0ITsKCQkJCShpdGVtLmJpdEFuZChzaGlmdCkgPSAwKS5pZiB7CgkJCQkJemVyb2VzLmFkZCEoaXRlbSkKCQkJCX0gewoJCQkJCW9uZXMuYWRkIShpdGVtKQoJCQkJfTsKCQkJCSh6ZXJvZXMgKysgbyArKyBvbmVzKS53aXRoSW5kZXhEbyB7IDplYWNoIDppbmRleCB8CgkJCQkJc2VsZltpbmRleF0gOj0gZWFjaAoJCQkJfTsKCQkJCW1vbml0b3JGdW5jdGlvbihzZWxmKTsKCQkJCWNvbnRpbnVlIDo9IHNlbGYuaXNTb3J0ZWQubm90CgkJCX07CgkJCWNvbnRpbnVlLmlmVHJ1ZSB7CgkJCQltb25pdG9yRnVuY3Rpb24oc2VsZik7CgkJCQlzaGlmdCA6PSBzaGlmdCA8PCAxCgkJCX0KCQl9OwoJCXNlbGYKCX0=",
  function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    );

    let _shift = 1n;
    _whileFalse_2(function () {
      return _isSorted_1(_self);
    }, function () {
      let _zeroes = [];
      let _ones = [];
      let _continue = true;
      let _o = _copy_1(_self);
      _whileTrue_2(function () {
        return _ampersand_2(_continue, function () {
          return _exclamationMarkEqualsSign_2(_size_1(_o), 0n);
        });
      }, function () {
        let _item = _removeFirstInPlace_1(_o);
        _if_3(_equalsSign_2(_bitAnd_2(_item, _shift), 0n), function () {
          return _addInPlace_2(_zeroes, _item);
        }, function () {
          return _addInPlace_2(_ones, _item);
        });
        _withIndexDo_2(
          _plusSignPlusSign_2(_plusSignPlusSign_2(_zeroes, _o), _ones),
          function (_each, _index) {
            return _putInPlace_3(_self, _index, _each);
          },
        );
        _monitorFunction_1(_self);
        return _continue = _not_1(_isSorted_1(_self));
      });
      return _ifTrue_2(_continue, function () {
        _monitorFunction_1(_self);
        return _shift = _lessThanSignLessThanSign_2(_shift, 1n);
      });
    });
    return _self;
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["oddEvenSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5Lm9kZEV2ZW5Tb3J0IQoJfQ==",
  function (_self) {
    return _oddEvenSortInPlace_1(_copy_1(_self));
  },
], [
  ["oddEvenSortInPlace"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYub2RkRXZlblNvcnRXaXRoTW9uaXRvcihzb3J0RnVuY3Rpb24vMiwgbmlsLmNvbnN0YW50KQoJfQ==",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _oddEvenSortWithMonitor_3(_self, _sortFunction_2, _constant_1(null));
  },
], [
  ["oddEvenSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vZGRFdmVuU29ydCEoaXNMZXNzLzIpCgl9",
  function (_self) {
    return _oddEvenSortInPlace_2(_self, _isLess_2);
  },
], [
  ["oddEvenSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQlvZGRFdmVuU29ydFdpdGhNb25pdG9yLzIKCQkpCgl9",
  function (_self) {
    return _sortTracingState_2(_self, _oddEvenSortWithMonitor_2);
  },
], [
  ["oddEvenSortWithMonitor"],
  ["self", "sortFunction/2", "monitorFunction/1"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgOm1vbml0b3JGdW5jdGlvbi8xIHwKCQlsZXQgbiA9IHNlbGYuc2l6ZTsKCQlsZXQgaXNTb3J0ZWQgPSBmYWxzZTsKCQl7IGlzU29ydGVkIH0ud2hpbGVGYWxzZSB7CgkJCWlzU29ydGVkIDo9IHRydWU7CgkJCTEudG9EbygyKSB7IDpqIHwKCQkJCWoudG9CeURvKG4gLSAxLCAyKSB7IDppIHwKCQkJCQlzb3J0RnVuY3Rpb24oc2VsZltpICsgMV0sIHNlbGZbaV0pLmlmVHJ1ZSB7CgkJCQkJCXNlbGYuc3dhcFdpdGghKGksIGkgKyAxKTsKCQkJCQkJbW9uaXRvckZ1bmN0aW9uKHNlbGYpOwoJCQkJCQlpc1NvcnRlZCA6PSBmYWxzZQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJc2VsZgoJfQ==",
  function (_self, _sortFunction_2, _monitorFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );

    let _n = _size_1(_self);
    let _isSorted = false;
    _whileFalse_2(function () {
      return _isSorted;
    }, function () {
      _isSorted = true;
      return _toDo_3(1n, 2n, function (_j) {
        return _toByDo_4(_j, _hyphenMinus_2(_n, 1n), 2n, function (_i) {
          return _ifTrue_2(
            _sortFunction_2(
              _at_2(_self, _plusSign_2(_i, 1n)),
              _at_2(_self, _i),
            ),
            function () {
              _swapWithInPlace_3(_self, _i, _plusSign_2(_i, 1n));
              _monitorFunction_1(_self);
              return _isSorted = false;
            },
          );
        });
      });
    });
    return _self;
  },
], [
  ["oddEvenSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCXNlbGYub2RkRXZlblNvcnRXaXRoTW9uaXRvcihpc0xlc3MvMiwgbW9uaXRvckZ1bmN0aW9uLzEpCgl9",
  function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    );

    return _oddEvenSortWithMonitor_3(_self, _isLess_2, _monitorFunction_1);
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["gnomeSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5Lmdub21lU29ydCEKCX0=",
  function (_self) {
    return _gnomeSortInPlace_1(_copy_1(_self));
  },
], [
  ["gnomeSortInPlace"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuZ25vbWVTb3J0V2l0aE1vbml0b3Ioc29ydEZ1bmN0aW9uLzIsIG5pbC5jb25zdGFudCkKCX0=",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _gnomeSortWithMonitor_3(_self, _sortFunction_2, _constant_1(null));
  },
], [
  ["gnomeSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nbm9tZVNvcnQhKGlzTGVzcy8yKQoJfQ==",
  function (_self) {
    return _gnomeSortInPlace_2(_self, _isLess_2);
  },
], [
  ["gnomeSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQlnbm9tZVNvcnRXaXRoTW9uaXRvci8yCgkJKQoJfQ==",
  function (_self) {
    return _sortTracingState_2(_self, _gnomeSortWithMonitor_2);
  },
], [
  ["gnomeSortWithMonitor"],
  ["self", "sortFunction/2", "monitorFunction/1"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgOm1vbml0b3JGdW5jdGlvbi8xIHwKCQlsZXQgbiA9IHNlbGYuc2l6ZTsKCQlsZXQgaSA9IDE7CgkJeyBpIDw9IG4gfS53aGlsZVRydWUgewoJCQkoCgkJCQlpID0gMSB8IHsKCQkJCQlzb3J0RnVuY3Rpb24oc2VsZltpXSwgc2VsZltpIC0gMV0pLm5vdAoJCQkJfQoJCQkpLmlmIHsKCQkJCWkgOj0gaSArIDEKCQkJfSB7CgkJCQlzZWxmLnN3YXBXaXRoIShpLCBpIC0gMSk7CgkJCQltb25pdG9yRnVuY3Rpb24oc2VsZik7CgkJCQlpIDo9IGkgLSAxCgkJCX0KCQl9OwoJCXNlbGYKCX0=",
  function (_self, _sortFunction_2, _monitorFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );

    let _n = _size_1(_self);
    let _i = 1n;
    _whileTrue_2(function () {
      return _lessThanSignEqualsSign_2(_i, _n);
    }, function () {
      return _if_3(
        _verticalLine_2(_equalsSign_2(_i, 1n), function () {
          return _not_1(
            _sortFunction_2(
              _at_2(_self, _i),
              _at_2(_self, _hyphenMinus_2(_i, 1n)),
            ),
          );
        }),
        function () {
          return _i = _plusSign_2(_i, 1n);
        },
        function () {
          _swapWithInPlace_3(_self, _i, _hyphenMinus_2(_i, 1n));
          _monitorFunction_1(_self);
          return _i = _hyphenMinus_2(_i, 1n);
        },
      );
    });
    return _self;
  },
], [
  ["gnomeSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCXNlbGYuZ25vbWVTb3J0V2l0aE1vbml0b3IoaXNMZXNzLzIsIG1vbml0b3JGdW5jdGlvbi8xKQoJfQ==",
  function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    );

    return _gnomeSortWithMonitor_3(_self, _isLess_2, _monitorFunction_1);
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["shuffleSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnNodWZmbGVTb3J0IQoJfQ==",
  function (_self) {
    return _shuffleSortInPlace_1(_copy_1(_self));
  },
], [
  ["shuffleSortInPlace"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuc2h1ZmZsZVNvcnRXaXRoTW9uaXRvcihzb3J0RnVuY3Rpb24vMiwgbmlsLmNvbnN0YW50KQoJfQ==",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _shuffleSortWithMonitor_3(_self, _sortFunction_2, _constant_1(null));
  },
], [
  ["shuffleSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaHVmZmxlU29ydCEoaXNMZXNzLzIpCgl9",
  function (_self) {
    return _shuffleSortInPlace_2(_self, _isLess_2);
  },
], [
  ["shuffleSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQlzaHVmZmxlU29ydFdpdGhNb25pdG9yLzIKCQkpCgl9",
  function (_self) {
    return _sortTracingState_2(_self, _shuffleSortWithMonitor_2);
  },
], [
  ["shuffleSortWithMonitor"],
  ["self", "sortFunction/2", "monitorFunction/1"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgOm1vbml0b3JGdW5jdGlvbi8xIHwKCQlsZXQgYmVnaW4gPSAxOwoJCWxldCBlbmQgPSBzZWxmLnNpemUgLSAxOwoJCWxldCBmaW5pc2hlZCA9IGZhbHNlOwoJCXsgZmluaXNoZWQgfS53aGlsZUZhbHNlIHsKCQkJZmluaXNoZWQgOj0gdHJ1ZTsKCQkJYmVnaW4udG9EbyhlbmQpIHsgOmkgfAoJCQkJc29ydEZ1bmN0aW9uKHNlbGZbaSArIDFdLCBzZWxmW2ldKS5pZlRydWUgewoJCQkJCXNlbGYuc3dhcFdpdGghKGksIGkgKyAxKTsKCQkJCQltb25pdG9yRnVuY3Rpb24oc2VsZik7CgkJCQkJZmluaXNoZWQgOj0gZmFsc2UKCQkJCX0KCQkJfTsKCQkJZmluaXNoZWQuaWZGYWxzZSB7CgkJCQlmaW5pc2hlZCA6PSB0cnVlOwoJCQkJZW5kIDo9IGVuZCAtIDE7CgkJCQllbmQuZG93blRvRG8oYmVnaW4pIHsgOmkgfAoJCQkJCXNvcnRGdW5jdGlvbihzZWxmW2kgKyAxXSwgc2VsZltpXSkuaWZUcnVlIHsKCQkJCQkJc2VsZi5zd2FwV2l0aCEoaSwgaSArIDEpOwoJCQkJCQltb25pdG9yRnVuY3Rpb24oc2VsZik7CgkJCQkJCWZpbmlzaGVkIDo9IGZhbHNlCgkJCQkJfQoJCQkJfQoJCQl9OwoJCQliZWdpbiA6PSBiZWdpbiArIDEKCQl9OwoJCXNlbGYKCX0=",
  function (_self, _sortFunction_2, _monitorFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _sortFunction_2, _monitorFunction_1",
    );

    let _begin = 1n;
    let _end = _hyphenMinus_2(_size_1(_self), 1n);
    let _finished = false;
    _whileFalse_2(function () {
      return _finished;
    }, function () {
      _finished = true;
      _toDo_3(_begin, _end, function (_i) {
        return _ifTrue_2(
          _sortFunction_2(_at_2(_self, _plusSign_2(_i, 1n)), _at_2(_self, _i)),
          function () {
            _swapWithInPlace_3(_self, _i, _plusSign_2(_i, 1n));
            _monitorFunction_1(_self);
            return _finished = false;
          },
        );
      });
      _ifFalse_2(_finished, function () {
        _finished = true;
        _end = _hyphenMinus_2(_end, 1n);
        return _downToDo_3(_end, _begin, function (_i) {
          return _ifTrue_2(
            _sortFunction_2(
              _at_2(_self, _plusSign_2(_i, 1n)),
              _at_2(_self, _i),
            ),
            function () {
              _swapWithInPlace_3(_self, _i, _plusSign_2(_i, 1n));
              _monitorFunction_1(_self);
              return _finished = false;
            },
          );
        });
      });
      return _begin = _plusSign_2(_begin, 1n);
    });
    return _self;
  },
], [
  ["shuffleSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCXNlbGYuc2h1ZmZsZVNvcnRXaXRoTW9uaXRvcihpc0xlc3MvMiwgbW9uaXRvckZ1bmN0aW9uLzEpCgl9",
  function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    );

    return _shuffleSortWithMonitor_3(_self, _isLess_2, _monitorFunction_1);
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["sortTracingComparisons"],
  ["self", "sort/2"],
  "eyA6c2VsZiA6c29ydC8yIHwKCQlsZXQgYSA9IFtdOwoJCWxldCBiID0gW107CgkJbGV0IGMgPSBzZWxmLnNvcnQgeyA6cCA6cSB8CgkJCWEuYWRkIShwKTsKCQkJYi5hZGQhKHEpOwoJCQlwIDwgcQoJCX07CgkJW2MsIGEsIGJdCgl9",
  function (_self, _sort_2) {
    sl.splArityCheck(
      _sort_2,
      2,
      "Function definition: _self, _sort_2",
    );

    let _a = [];
    let _b = [];
    let _c = _sort_2(_self, function (_p, _q) {
      _addInPlace_2(_a, _p);
      _addInPlace_2(_b, _q);
      return _lessThanSign_2(_p, _q);
    });
    return [_c, _a, _b];
  },
], [
  ["sortTracingState"],
  ["self", "sort/2"],
  "eyA6c2VsZiA6c29ydC8yIHwKCQlsZXQgbSA9IFtzZWxmLmNvcHldOwoJCXNlbGYuc29ydCB7IDp4IHwKCQkJbS5hZGQhKHguY29weSkKCQl9OwoJCW0KCX0=",
  function (_self, _sort_2) {
    sl.splArityCheck(
      _sort_2,
      2,
      "Function definition: _self, _sort_2",
    );

    let _m = [_copy_1(_self)];
    _sort_2(_self, function (_x) {
      return _addInPlace_2(_m, _copy_1(_x));
    });
    return _m;
  },
]]);
_declareMethodList_3(["List"], "Sort", [[
  ["farthestFirstTraversal"],
  ["self", "k", "distanceFunction/2", "reductionFunction/1"],
  "eyA6c2VsZiA6ayA6ZGlzdGFuY2VGdW5jdGlvbi8yIDpyZWR1Y3Rpb25GdW5jdGlvbi8xIHwKCQlsZXQgYW5zd2VyID0gW3NlbGZba11dOwoJCWxldCByZW1haW5pbmcgPSBzZWxmLmNvcHk7CgkJcmVtYWluaW5nLnJlbW92ZUF0IShrKTsKCQl7IHJlbWFpbmluZy5pc0VtcHR5IH0ud2hpbGVGYWxzZSB7CgkJCWxldCBkaXN0YW5jZXMgPSByZW1haW5pbmcuY29sbGVjdCB7IDpwIHwKCQkJCXJlZHVjdGlvbkZ1bmN0aW9uKAoJCQkJCWFuc3dlci5jb2xsZWN0IHsgOnEgfAoJCQkJCQlkaXN0YW5jZUZ1bmN0aW9uKHAsIHEpCgkJCQkJfQoJCQkJKQoJCQl9OwoJCQlsZXQgbWF4RGlzdGFuY2UgPSBkaXN0YW5jZXMubWF4OwoJCQlsZXQgaW5kZXggPSBkaXN0YW5jZXMuaW5kZXhPZihtYXhEaXN0YW5jZSk7CgkJCWFuc3dlci5hZGQhKHJlbWFpbmluZ1tpbmRleF0pOwoJCQlyZW1haW5pbmcucmVtb3ZlQXQhKGluZGV4KQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _k, _distanceFunction_2, _reductionFunction_1) {
    sl.splArityCheck(
      _distanceFunction_2,
      2,
      "Function definition: _self, _k, _distanceFunction_2, _reductionFunction_1",
    );
    sl.splArityCheck(
      _reductionFunction_1,
      1,
      "Function definition: _self, _k, _distanceFunction_2, _reductionFunction_1",
    );

    let _answer = [_at_2(_self, _k)];
    let _remaining = _copy_1(_self);
    _removeAtInPlace_2(_remaining, _k);
    _whileFalse_2(function () {
      return _isEmpty_1(_remaining);
    }, function () {
      let _distances = _collect_2(_remaining, function (_p) {
        return _reductionFunction_1(_collect_2(_answer, function (_q) {
          return _distanceFunction_2(_p, _q);
        }));
      });
      let _maxDistance = _max_1(_distances);
      let _index = _indexOf_2(_distances, _maxDistance);
      _addInPlace_2(_answer, _at_2(_remaining, _index));
      return _removeAtInPlace_2(_remaining, _index);
    });
    return _answer;
  },
], [
  ["farthestFirstTraversal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mYXJ0aGVzdEZpcnN0VHJhdmVyc2FsKDEsIGV1Y2xpZGVhbkRpc3RhbmNlLzIsIG1pbi8xKQoJfQ==",
  function (_self) {
    return _farthestFirstTraversal_4(_self, 1n, _euclideanDistance_2, _min_1);
  },
]]);
