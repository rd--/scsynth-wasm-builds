_declareType_6("TowersDisk", false, "TowersBenchmark", ["@Object"], [
  "size",
  "next",
], "Integer");
_declareMethodList_3(["TowersDisk"], "TowersBenchmark", []);
_declareMethodList_3(["Integer"], "TowersBenchmark", [[
  ["TowersDisk"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkVG93ZXJzRGlzayhzZWxmLCBuaWwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedTowersDisk_2(_self, null);
  }, ["self"]),
]]);
_declareType_6("TowersBenchmark", false, "TowersBenchmark", ["@Object"], [
  "piles",
  "movesDone",
], null);
_declareMethodList_3(["TowersBenchmark"], "TowersBenchmark", [[
  ["benchmark"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5waWxlcyA6PSBMaXN0KDMsIG5pbCk7CgkJc2VsZi5idWlsZFRvd2VyQXREaXNrcygxLCAxMyk7CgkJc2VsZi5tb3Zlc0RvbmUgOj0gMDsKCQlzZWxmLm1vdmVEaXNrc0Zyb21UbygxMywgMSwgMik7CgkJc2VsZi5tb3Zlc0RvbmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _pilesMutateInPlace_2(_self, _List_2(3n, null));
    _buildTowerAtDisks_3(_self, 1n, 13n);
    _movesDoneMutateInPlace_2(_self, 0n);
    _moveDisksFromTo_4(_self, 13n, 1n, 2n);
    return _movesDone_1(_self);
  }, ["self"]),
], [
  ["buildTowerAtDisks"],
  ["self", "pile", "disks"],
  "eyA6c2VsZiA6cGlsZSA6ZGlza3MgfAoJCWRpc2tzLnRvQnlEbygwLCAtMSkgeyA6aSB8CgkJCXNlbGYucHVzaERpc2tPblBpbGUoVG93ZXJzRGlzayhpKSwgcGlsZSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _pile, _disks) {
    /* Statements */
    return _toByDo_4(
      _disks,
      0n,
      -1n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _pushDiskOnPile_3(_self, _TowersDisk_1(_i), _pile);
      }, ["i"]),
    );
  }, ["self", "pile", "disks"]),
], [
  ["moveDisksFromTo"],
  ["self", "disks", "fromPile", "toPile"],
  "eyA6c2VsZiA6ZGlza3MgOmZyb21QaWxlIDp0b1BpbGUgfAoJCShkaXNrcyA9IDEpLmlmIHsKCQkJc2VsZi5tb3ZlVG9wRGlza0Zyb21Ubyhmcm9tUGlsZSwgdG9QaWxlKQoJCX0gewoJCQlsZXQgb3RoZXJQaWxlID0gNiAtIGZyb21QaWxlIC0gdG9QaWxlOwoJCQlzZWxmLm1vdmVEaXNrc0Zyb21UbyhkaXNrcyAtIDEsIGZyb21QaWxlLCBvdGhlclBpbGUpOwoJCQlzZWxmLm1vdmVUb3BEaXNrRnJvbVRvKGZyb21QaWxlLCB0b1BpbGUpOwoJCQlzZWxmLm1vdmVEaXNrc0Zyb21UbyhkaXNrcyAtIDEsIG90aGVyUGlsZSwgdG9QaWxlKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _disks, _fromPile, _toPile) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_disks, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _moveTopDiskFromTo_3(_self, _fromPile, _toPile);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _otherPile = _hyphenMinus_2(_hyphenMinus_2(6n, _fromPile), _toPile);
        _moveDisksFromTo_4(
          _self,
          _hyphenMinus_2(_disks, 1n),
          _fromPile,
          _otherPile,
        );
        _moveTopDiskFromTo_3(_self, _fromPile, _toPile);
        return _moveDisksFromTo_4(
          _self,
          _hyphenMinus_2(_disks, 1n),
          _otherPile,
          _toPile,
        );
      }, []),
    );
  }, ["self", "disks", "fromPile", "toPile"]),
], [
  ["moveTopDiskFromTo"],
  ["self", "fromPile", "toPile"],
  "eyA6c2VsZiA6ZnJvbVBpbGUgOnRvUGlsZSB8CgkJc2VsZi5wdXNoRGlza09uUGlsZSgoc2VsZi5wb3BEaXNrRnJvbShmcm9tUGlsZSkpLCB0b1BpbGUpOwoJCXNlbGYubW92ZXNEb25lIDo9IHNlbGYubW92ZXNEb25lICsgMQoJfQ==",
  sl.annotateFunction(function (_self, _fromPile, _toPile) {
    /* Statements */
    _pushDiskOnPile_3(_self, _popDiskFrom_2(_self, _fromPile), _toPile);
    return _movesDoneMutateInPlace_2(
      _self,
      _plusSign_2(_movesDone_1(_self), 1n),
    );
  }, ["self", "fromPile", "toPile"]),
], [
  ["popDiskFrom"],
  ["self", "pile"],
  "eyA6c2VsZiA6cGlsZSB8CgkJbGV0IHRvcCA9IHNlbGYucGlsZXNbcGlsZV07CgkJdG9wLmlzTmlsLmlmVHJ1ZSB7CgkJCSdBdHRlbXB0aW5nIHRvIHJlbW92ZSBhIGRpc2sgZnJvbSBhbiBlbXB0eSBwaWxlJy5lcnJvcgoJCX07CgkJc2VsZi5waWxlc1twaWxlXSA6PSB0b3AubmV4dDsKCQl0b3AubmV4dCA6PSBuaWw7CgkJdG9wCgl9",
  sl.annotateFunction(function (_self, _pile) {
    /* Statements */
    let _top = _at_2(_piles_1(_self), _pile);
    _ifTrue_2(
      _isNil_1(_top),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("Attempting to remove a disk from an empty pile");
      }, []),
    );
    _putInPlace_3(_piles_1(_self), _pile, _next_1(_top));
    _nextMutateInPlace_2(_top, null);
    return _top;
  }, ["self", "pile"]),
], [
  ["pushDiskOnPile"],
  ["self", "disk", "pile"],
  "eyA6c2VsZiA6ZGlzayA6cGlsZSB8CgkJbGV0IHRvcCA9IHNlbGYucGlsZXNbcGlsZV07CgkJKAoJCQl0b3AuaXNOb3ROaWwgJiB7CgkJCQlkaXNrLnNpemUgPj0gdG9wLnNpemUKCQkJfQoJCSkuaWZUcnVlIHsKCQkJJ0Nhbm5vdCBwdXQgYSBiaWcgZGlzayBvbiBhIHNtYWxsZXIgb25lJy5lcnJvcgoJCX07CgkJZGlzay5uZXh0IDo9IHRvcDsKCQlzZWxmLnBpbGVzW3BpbGVdIDo9IGRpc2sKCX0=",
  sl.annotateFunction(function (_self, _disk, _pile) {
    /* Statements */
    let _top = _at_2(_piles_1(_self), _pile);
    _ifTrue_2(
      _ampersand_2(
        _isNotNil_1(_top),
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSignEqualsSign_2(_size_1(_disk), _size_1(_top));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("Cannot put a big disk on a smaller one");
      }, []),
    );
    _nextMutateInPlace_2(_disk, _top);
    return _putInPlace_3(_piles_1(_self), _pile, _disk);
  }, ["self", "disk", "pile"]),
], [
  ["verifyResult"],
  ["self", "result"],
  "eyA6c2VsZiA6cmVzdWx0IHwKCQlyZXN1bHQgPSA4MTkxCgl9",
  sl.annotateFunction(function (_self, _result) {
    /* Statements */
    return _equalsSign_2(_result, 8191n);
  }, ["self", "result"]),
]]);
_declareMethodList_3(["Void"], "TowersBenchmark", [[
  ["TowersBenchmark"],
  [],
  "ewoJCW5ld1Rvd2Vyc0JlbmNobWFyaygpLmJlbmNobWFyawoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _benchmark_1(_newTowersBenchmark_0());
  }, []),
]]);
