_declareMethodList_3(["List", "Range", "String"], "CopySequence", [[
  ["chunksOf"],
  ["self", "chunkSize"],
  "eyA6c2VsZiA6Y2h1bmtTaXplIHwKCQlzZWxmLmNodW5rc09mRnJvbShjaHVua1NpemUsIDEpCgl9",
  sl.annotateFunction(function (_self, _chunkSize) {
    /* Statements */
    return _chunksOfFrom_3(_self, _chunkSize, 1n);
  }, ["self", "chunkSize"]),
], [
  ["chunksOfFrom"],
  ["self", "chunkSize", "startingAt"],
  "eyA6c2VsZiA6Y2h1bmtTaXplIDpzdGFydGluZ0F0IHwKCQlsZXQgY2h1bmtDb3VudCA9IChzZWxmLnNpemUgLSBzdGFydGluZ0F0ICsgMSAvIGNodW5rU2l6ZSkuY2VpbGluZzsKCQkwLnRvKGNodW5rQ291bnQgLSAxKS5jb2xsZWN0IHsgOmkgfAoJCQlsZXQgc3RhcnRJbmRleCA9IGkgKiBjaHVua1NpemUgKyBzdGFydGluZ0F0OwoJCQlsZXQgc3RvcEluZGV4ID0gKHN0YXJ0SW5kZXggKyBjaHVua1NpemUgLSAxKS5taW4oc2VsZi5zaXplKTsKCQkJc2VsZi5jb3B5RnJvbVRvKHN0YXJ0SW5kZXgsIHN0b3BJbmRleCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _chunkSize, _startingAt) {
    /* Statements */
    let _chunkCount = _ceiling_1(
      _solidus_2(
        _plusSign_2(_hyphenMinus_2(_size_1(_self), _startingAt), 1n),
        _chunkSize,
      ),
    );
    return _collect_2(
      _to_2(0n, _hyphenMinus_2(_chunkCount, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _startIndex = _plusSign_2(_asterisk_2(_i, _chunkSize), _startingAt);
        let _stopIndex = _min_2(
          _hyphenMinus_2(_plusSign_2(_startIndex, _chunkSize), 1n),
          _size_1(_self),
        );
        return _copyFromTo_3(_self, _startIndex, _stopIndex);
      }, ["i"]),
    );
  }, ["self", "chunkSize", "startingAt"]),
]]);
