_declareType_6("ColourPalette", false, "ColourPalette", ["@Object", "@Store"], [
  "colourList",
], "List");
_declareMethodList_3(["ColourPalette"], "ColourPalette", [[
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuY29sb3VyTGlzdC5hdChpbmRleCkKCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _at_2(_colourList_1(_self), _index);
  }, ["self", "index"]),
], [
  ["continuousColourGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xvdXJMaXN0LmNvbnRpbnVvdXNDb2xvdXJHcmFkaWVudAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _continuousColourGradient_1(_colourList_1(_self));
  }, ["self"]),
], [
  ["discreteColourGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xvdXJMaXN0LmRpc2NyZXRlQ29sb3VyR3JhZGllbnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _discreteColourGradient_1(_colourList_1(_self));
  }, ["self"]),
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaXNjcmV0ZUNvbG91ckdyYWRpZW50LmRyYXdpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _drawing_1(_discreteColourGradient_1(_self));
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xvdXJMaXN0LnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_colourList_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "ColourPalette", [[
  ["namedColourPalette"],
  ["collectionName", "paletteName"],
  "eyA6Y29sbGVjdGlvbk5hbWUgOnBhbGV0dGVOYW1lIHwKCQlDb2xvdXJQYWxldHRlKAoJCQlzeXN0ZW0KCQkJLmNvbG91clBhbGV0dGVzCgkJCS5hdChjb2xsZWN0aW9uTmFtZSkKCQkJLmF0KHBhbGV0dGVOYW1lKQoJCSkKCX0=",
  sl.annotateFunction(function (_collectionName, _paletteName) {
    /* Statements */
    return _ColourPalette_1(
      _at_2(_at_2(_colourPalettes_1(_system), _collectionName), _paletteName),
    );
  }, ["collectionName", "paletteName"]),
], [
  ["namedColourPalette"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmNsdWRlcygnLycpLmlmIHsKCQkJbGV0IFtjb2xsZWN0aW9uTmFtZSwgcGFsZXR0ZU5hbWVdID0gc2VsZi5zcGxpdE9uKCcvJyk7CgkJCWNvbGxlY3Rpb25OYW1lLm5hbWVkQ29sb3VyUGFsZXR0ZShwYWxldHRlTmFtZSkKCQl9IHsKCQkJbGV0IGFuc3dlciA9IFtdOwoJCQlzeXN0ZW0uY29sb3VyUGFsZXR0ZXMuZG8geyA6ZWFjaCB8CgkJCQllYWNoLmtleXNBbmRWYWx1ZXNEbyB7IDprZXkgOnZhbHVlIHwKCQkJCQkoa2V5ID0gc2VsZikuaWZUcnVlIHsKCQkJCQkJYW5zd2VyLmFkZCEodmFsdWUpCgkJCQkJfQoJCQkJfQoJCQl9OwoJCQlhbnN3ZXIuc2l6ZS5jYXNlT2YoWwoJCQkJMCAtPiB7IHNlbGYuZXJyb3IoJ25hbWVkQ29sb3VyUGFsZXR0ZTogdW5rbm93biBjb2xvdXIgcGFsZXR0ZScpIH0sCgkJCQkxIC0+IHsgQ29sb3VyUGFsZXR0ZShhbnN3ZXJbMV0pIH0KCQkJXSkgewoJCQkJc2VsZi5lcnJvcignbmFtZWRDb2xvdXJQYWxldHRlOiBtdWx0aXBsZSBtYXRjaGVzJykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _includes_2(_self, "/"),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_splitOn_2(_self, "/"), 2n);
        let _collectionName = _at_2(__SplVar1, 1n);
        let _paletteName = _at_2(__SplVar1, 2n);
        return _namedColourPalette_2(_collectionName, _paletteName);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _do_2(
          _colourPalettes_1(_system),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _keysAndValuesDo_2(
              _each,
              sl.annotateFunction(function (_key, _value) {
                /* Statements */
                return _ifTrue_2(
                  _equalsSign_2(_key, _self),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(_answer, _value);
                  }, []),
                );
              }, ["key", "value"]),
            );
          }, ["each"]),
        );
        return _caseOf_3(
          _size_1(_answer),
          [
            _hyphenMinusGreaterThanSign_2(
              0n,
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(
                  _self,
                  "namedColourPalette: unknown colour palette",
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _ColourPalette_1(_at_2(_answer, 1n));
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "namedColourPalette: multiple matches");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ColourPalette", [[
  ["ColourPalette"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQ29sb3VyUGFsZXR0ZShzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedColourPalette_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "ColourPalette", [[
  ["colourPalettes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdDb2xvdXJQYWxldHRlcycKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "ColourPalettes");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "ColourPalettes"],
      ["category", "Graphics/Colour"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/colour/ColourPalettes.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _collect_2(
                _i,
                sl.annotateFunction(function (_j) {
                  /* Statements */
                  return _collect_2(
                    _j,
                    sl.annotateFunction(function (_k) {
                      /* Statements */
                      return _solidus_2(_List_1(_parseBase16_1(_k)), 255n);
                    }, ["k"]),
                  );
                }, ["j"]),
              );
            }, ["i"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
