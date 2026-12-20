_declareType_6("ColourPalette", false, "ColourPalette", ["@Object", "@Store"], [
  "colourList",
], "List");
_declareMethodList_3(["ColourPalette"], "ColourPalette", [[
  ["arrayPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xvdXJMaXN0LmVuY2xvc2UuYXJyYXlQbG90Cgl9",
  function (_self) {
    return _arrayPlot_1(_enclose_1(_colourList_1(_self)));
  },
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuY29sb3VyTGlzdC5hdChpbmRleCkKCX0=",
  function (_self, _index) {
    return _at_2(_colourList_1(_self), _index);
  },
], [
  ["continuousColourGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xvdXJMaXN0LmNvbnRpbnVvdXNDb2xvdXJHcmFkaWVudAoJfQ==",
  function (_self) {
    return _continuousColourGradient_1(_colourList_1(_self));
  },
], [
  ["discreteColourGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xvdXJMaXN0LmRpc2NyZXRlQ29sb3VyR3JhZGllbnQKCX0=",
  function (_self) {
    return _discreteColourGradient_1(_colourList_1(_self));
  },
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaXNjcmV0ZUNvbG91ckdyYWRpZW50LmRyYXdpbmcKCX0=",
  function (_self) {
    return _drawing_1(_discreteColourGradient_1(_self));
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xvdXJMaXN0LnNpemUKCX0=",
  function (_self) {
    return _size_1(_colourList_1(_self));
  },
]]);
_declareMethodList_3(["String"], "ColourPalette", [[
  ["namedColourPalette"],
  ["collectionName", "paletteName"],
  "eyA6Y29sbGVjdGlvbk5hbWUgOnBhbGV0dGVOYW1lIHwKCQlzeXN0ZW0KCQkuY29sb3VyUGFsZXR0ZXMKCQkuYXQoY29sbGVjdGlvbk5hbWUpCgkJLmF0KHBhbGV0dGVOYW1lKQoJfQ==",
  function (_collectionName, _paletteName) {
    return _at_2(
      _at_2(_colourPalettes_1(_system), _collectionName),
      _paletteName,
    );
  },
], [
  ["namedColourPalette"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmNsdWRlcygnLycpLmlmIHsKCQkJbGV0IFtjb2xsZWN0aW9uTmFtZSwgcGFsZXR0ZU5hbWVdID0gc2VsZi5zcGxpdE9uKCcvJyk7CgkJCWNvbGxlY3Rpb25OYW1lLm5hbWVkQ29sb3VyUGFsZXR0ZShwYWxldHRlTmFtZSkKCQl9IHsKCQkJbGV0IGFuc3dlciA9IFtdOwoJCQlzeXN0ZW0uY29sb3VyUGFsZXR0ZXMuZG8geyA6ZWFjaCB8CgkJCQllYWNoLmtleXNBbmRWYWx1ZXNEbyB7IDprZXkgOnZhbHVlIHwKCQkJCQkoa2V5ID0gc2VsZikuaWZUcnVlIHsKCQkJCQkJYW5zd2VyLmFkZCEodmFsdWUpCgkJCQkJfQoJCQkJfQoJCQl9OwoJCQlhbnN3ZXIuc2l6ZS5jYXNlT2YoCgkJCQlbCgkJCQkJMEwgLT4geyBzZWxmLmVycm9yKCduYW1lZENvbG91clBhbGV0dGU6IHVua25vd24gY29sb3VyIHBhbGV0dGUnKSB9LAoJCQkJCTFMIC0+IHsgYW5zd2VyWzFMXSB9CgkJCQldCgkJCSkgewoJCQkJc2VsZi5lcnJvcignbmFtZWRDb2xvdXJQYWxldHRlOiBtdWx0aXBsZSBtYXRjaGVzJykKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _if_3(_includes_2(_self, "/"), function () {
      let __SplVar1 = _assertIsOfSize_2(_splitOn_2(_self, "/"), 2n);
      let _collectionName = _at_2(__SplVar1, 1n);
      let _paletteName = _at_2(__SplVar1, 2n);
      return _namedColourPalette_2(_collectionName, _paletteName);
    }, function () {
      let _answer = [];
      _do_2(_colourPalettes_1(_system), function (_each) {
        return _keysAndValuesDo_2(_each, function (_key, _value) {
          return _ifTrue_2(_equalsSign_2(_key, _self), function () {
            return _addInPlace_2(_answer, _value);
          });
        });
      });
      return _caseOf_3(_size_1(_answer), [
        _hyphenMinusGreaterThanSign_2(0n, function () {
          return _error_2(_self, "namedColourPalette: unknown colour palette");
        }),
        _hyphenMinusGreaterThanSign_2(1n, function () {
          return _at_2(_answer, 1n);
        }),
      ], function () {
        return _error_2(_self, "namedColourPalette: multiple matches");
      });
    });
  },
]]);
_declareMethodList_3(["List"], "ColourPalette", [[
  ["ColourPalette"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQ29sb3VyUGFsZXR0ZShzZWxmKQoJfQ==",
  function (_self) {
    return _uncheckedColourPalette_1(_self);
  },
]]);
_declareMethodList_3(["System"], "ColourPalette", [[
  ["colourPalettes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdDb2xvdXJQYWxldHRlcycKCQkpCgl9",
  function (_self) {
    return _requireLibraryItem_2(_self, "ColourPalettes");
  },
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
      ["parser", function (_libraryItem) {
        return _collect_2(_libraryItem, function (_i) {
          return _collect_2(_i, function (_j) {
            return _ColourPalette_1(_collect_2(_j, function (_k) {
              return _solidus_2(_List_1(_parseBase16_1(_k)), 255.0);
            }));
          });
        });
      }],
    ]),
  ),
);
