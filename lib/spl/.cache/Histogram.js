_declareMethodList_3(["@Collection"], "Histogram", [[
  ["binCounts"],
  ["self", "b"],
  "eyA6c2VsZiA6YiB8CgkJc2VsZi5iaW5MaXN0cyhiKS5jb2xsZWN0KHNpemUvMSkKCX0=",
  function (_self, _b) {
    return _collect_2(_binLists_2(_self, _b), _size_1);
  },
], [
  ["binCounts"],
  ["self", "b1", "b2"],
  "eyA6c2VsZiA6YjEgOmIyIHwKCQlzZWxmLmJpbkxpc3RzKGIxLCBiMikuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5jb2xsZWN0KHNpemUvMSkKCQl9Cgl9",
  function (_self, _b1, _b2) {
    return _collect_2(_binLists_3(_self, _b1, _b2), function (_each) {
      return _collect_2(_each, _size_1);
    });
  },
], [
  ["binLists"],
  ["self", "b"],
  "eyA6c2VsZiA6YiB8CgkJc2VsZi5iaW5MaXN0c0ZvcigKCQkJUmFuZ2UoYlsxXSwgYlsyXSwgYlszXSkuTGlzdAoJCSkKCX0=",
  function (_self, _b) {
    return _binListsFor_2(
      _self,
      _List_1(_Range_3(_at_2(_b, 1n), _at_2(_b, 2n), _at_2(_b, 3n))),
    );
  },
], [
  ["binLists"],
  ["self", "b1", "b2"],
  "eyA6c2VsZiA6YjEgOmIyIHwKCQlzZWxmLmJpbkxpc3RzRm9yKAoJCQlSYW5nZShiMVsxXSwgYjFbMl0sIGIxWzNdKS5MaXN0LAoJCQlSYW5nZShiMlsxXSwgYjJbMl0sIGIyWzNdKS5MaXN0CgkJKQoJfQ==",
  function (_self, _b1, _b2) {
    return _binListsFor_3(
      _self,
      _List_1(_Range_3(_at_2(_b1, 1n), _at_2(_b1, 2n), _at_2(_b1, 3n))),
      _List_1(_Range_3(_at_2(_b2, 1n), _at_2(_b2, 2n), _at_2(_b2, 3n))),
    );
  },
], [
  ["binListsFor"],
  ["self", "b"],
  "eyA6c2VsZiA6YiB8CgkJbGV0IG4gPSBiLnNpemU7CgkJbGV0IGMgPSB7IFtdIH0gISAobiAtIDEpOwoJCXNlbGYuZG8geyA6ZSB8CgkJCShlID49IGJbMV0gJiB7IGUgPD0gYltuXSB9KS5pZlRydWUgewoJCQkJbGV0IGkgPSBiLmJpbmFyeVNlYXJjaExlZnRtb3N0KGUpLm1pbihuIC0gMSk7CgkJCQljW2ldLmFkZCEoZSkKCQkJfQoJCX07CgkJYwoJfQ==",
  function (_self, _b) {
    let _n = _size_1(_b);
    let _c = _exclamationMark_2(function () {
      return [];
    }, _hyphenMinus_2(_n, 1n));
    _do_2(_self, function (_e) {
      return _ifTrue_2(
        _ampersand_2(
          _greaterThanSignEqualsSign_2(_e, _at_2(_b, 1n)),
          function () {
            return _lessThanSignEqualsSign_2(_e, _at_2(_b, _n));
          },
        ),
        function () {
          let _i = _min_2(
            _binarySearchLeftmost_2(_b, _e),
            _hyphenMinus_2(_n, 1n),
          );
          return _addInPlace_2(_at_2(_c, _i), _e);
        },
      );
    });
    return _c;
  },
], [
  ["binListsFor"],
  ["self", "b1", "b2"],
  "eyA6c2VsZiA6YjEgOmIyIHwKCQlsZXQgW20sIG5dID0gW2IxLnNpemUsIGIyLnNpemVdOwoJCWxldCBjID0geyBbXSB9ICEgW20gLSAxLCBuIC0gMV07CgkJc2VsZi5kbyB7IDplIHwKCQkJbGV0IFtlMSwgZTJdID0gZTsKCQkJKAoJCQkJZTEgPj0gYjFbMV0gJiB7CgkJCQkJZTEgPD0gYjFbbV0gJiB7CgkJCQkJCWUyID49IGIyWzFdICYgewoJCQkJCQkJZTIgPD0gYjJbbl0KCQkJCQkJfQoJCQkJCX0KCQkJCX0KCQkJKS5pZlRydWUgewoJCQkJbGV0IGkgPSBiMS5iaW5hcnlTZWFyY2hMZWZ0bW9zdChlMSkubWluKG0gLSAxKTsKCQkJCWxldCBqID0gYjIuYmluYXJ5U2VhcmNoTGVmdG1vc3QoZTIpLm1pbihuIC0gMSk7CgkJCQljW2ldW2pdLmFkZCEoZSkKCQkJfQoJCX07CgkJYwoJfQ==",
  function (_self, _b1, _b2) {
    let __SplVar1 = _assertIsOfSize_2([_size_1(_b1), _size_1(_b2)], 2n);
    let _m = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    let _c = _exclamationMark_2(function () {
      return [];
    }, [_hyphenMinus_2(_m, 1n), _hyphenMinus_2(_n, 1n)]);
    _do_2(_self, function (_e) {
      let __SplVar2 = _assertIsOfSize_2(_e, 2n);
      let _e1 = _at_2(__SplVar2, 1n);
      let _e2 = _at_2(__SplVar2, 2n);
      return _ifTrue_2(
        _ampersand_2(
          _greaterThanSignEqualsSign_2(_e1, _at_2(_b1, 1n)),
          function () {
            return _ampersand_2(
              _lessThanSignEqualsSign_2(_e1, _at_2(_b1, _m)),
              function () {
                return _ampersand_2(
                  _greaterThanSignEqualsSign_2(_e2, _at_2(_b2, 1n)),
                  function () {
                    return _lessThanSignEqualsSign_2(_e2, _at_2(_b2, _n));
                  },
                );
              },
            );
          },
        ),
        function () {
          let _i = _min_2(
            _binarySearchLeftmost_2(_b1, _e1),
            _hyphenMinus_2(_m, 1n),
          );
          let _j = _min_2(
            _binarySearchLeftmost_2(_b2, _e2),
            _hyphenMinus_2(_n, 1n),
          );
          return _addInPlace_2(_at_2(_at_2(_c, _i), _j), _e);
        },
      );
    });
    return _c;
  },
], [
  ["freedmanDiaconisRule"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJMiAqIChzZWxmLmludGVycXVhcnRpbGVSYW5nZSAvIChuIF4gKDEgLyAzKSkpCgl9",
  function (_self) {
    let _n = _size_1(_self);
    return _asterisk_2(
      2n,
      _solidus_2(
        _interquartileRange_1(_self),
        _circumflexAccent_2(_n, _solidus_2(1n, 3n)),
      ),
    );
  },
], [
  ["histogramList"],
  ["self", "b"],
  "eyA6c2VsZiA6YiB8CgkJbGV0IFtzdGFydCwgc3RvcCwgc3RlcF0gPSBiOwoJCXNlbGYuaGlzdG9ncmFtTGlzdEZvcigKCQkJTGlzdCgKCQkJCVJhbmdlKHN0YXJ0LCBzdG9wLCBzdGVwKQoJCQkpCgkJKQoJfQ==",
  function (_self, _b) {
    let __SplVar3 = _assertIsOfSize_2(_b, 3n);
    let _start = _at_2(__SplVar3, 1n);
    let _stop = _at_2(__SplVar3, 2n);
    let _step = _at_2(__SplVar3, 3n);
    return _histogramListFor_2(_self, _List_1(_Range_3(_start, _stop, _step)));
  },
], [
  ["histogramList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oaXN0b2dyYW1MaXN0Rm9yKAoJCQlMaXN0KAoJCQkJc2VsZi5oaXN0b2dyYW1MaXN0RmluZERpdmlzaW9ucwoJCQkpCgkJKQoJfQ==",
  function (_self) {
    return _histogramListFor_2(
      _self,
      _List_1(_histogramListFindDivisions_1(_self)),
    );
  },
], [
  ["histogramListFindDivisions"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnNpemUuc3FydC5jZWlsaW5nICsgMUw7CgkJbGV0IFttaW4sIG1heF0gPSBzZWxmLm1pbk1heDsKCQkobWluIC0tIG1heCkuZmluZERpdmlzaW9ucyhrKQoJfQ==",
  function (_self) {
    let _k = _plusSign_2(_ceiling_1(_sqrt_1(_size_1(_self))), 1n);
    let __SplVar4 = _assertIsOfSize_2(_minMax_1(_self), 2n);
    let _min = _at_2(__SplVar4, 1n);
    let _max = _at_2(__SplVar4, 2n);
    return _findDivisions_2(_hyphenMinusHyphenMinus_2(_min, _max), _k);
  },
], [
  ["histogramListFor"],
  ["self", "b"],
  "eyA6c2VsZiA6YiB8CgkJWwoJCQliLAoJCQlzZWxmLmJpbkxpc3RzRm9yKGIpLmNvbGxlY3Qoc2l6ZS8xKQoJCV0KCX0=",
  function (_self, _b) {
    return [_b, _collect_2(_binListsFor_2(_self, _b), _size_1)];
  },
], [
  ["histogramOf"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oaXN0b2dyYW1PZig9KSB7IDplYWNoIHwKCQkJZWFjaAoJCX0KCX0=",
  function (_self) {
    return _histogramOf_3(_self, _equalsSign_2, function (_each) {
      return _each;
    });
  },
], [
  ["scottsRule"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJc2VsZi5zdGFuZGFyZERldmlhdGlvbiAqICgoMjQgKiAxLnBpLnNxcnQpIC8gbikuY3ViZVJvb3QKCX0=",
  function (_self) {
    let _n = _size_1(_self);
    return _asterisk_2(
      _standardDeviation_1(_self),
      _cubeRoot_1(_solidus_2(_asterisk_2(24n, _sqrt_1(_pi_1(1n))), _n)),
    );
  },
], [
  ["sturgesRule"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbi5sb2coMikuZmxvb3IgKyAxCgl9",
  function (_self) {
    let _n = _size_1(_self);
    return _plusSign_2(_floor_1(_log_2(_n, 2n)), 1n);
  },
]]);
