/*  Requires: DocumentationTest HelpFile SmallKansas SmallProgram TextEditor  */

_declareType_6(
  "HelpFileViewer",
  false,
  "HelpFileViewer",
  ["@Object", "@UserEventTarget", "@View"],
  ["smallKansas", "outerElement", "eventListeners"],
  null,
);
_declareMethodList_3(["HelpFileViewer"], "HelpFileViewer", [[
  ["initializeInPlace"],
  ["self", "smallKansas"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgfAoJCXNlbGYuc21hbGxLYW5zYXMgOj0gc21hbGxLYW5zYXM7CgkJc2VsZi5vdXRlckVsZW1lbnQgOj0gJ2RpdicuY3JlYXRlRWxlbWVudCgKCQkJKAoJCQkJY2xhc3M6ICdoZWxwRmlsZVZpZXdlclBhbmUnCgkJCSkKCQkpOwoJCXNlbGYuZXZlbnRMaXN0ZW5lcnMgOj0gUmVjb3JkKCk7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas) {
    /* Statements */
    _smallKansasMutateInPlace_2(_self, _smallKansas);
    _outerElementMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "helpFileViewerPane"]])),
    );
    _eventListenersMutateInPlace_2(_self, _Record_0());
    return _self;
  }, ["self", "smallKansas"]),
], [
  ["showHelpFile"],
  ["self", "helpFile"],
  "eyA6c2VsZiA6aGVscEZpbGUgfAoJCWxldCBsaW5lcyA9IGhlbHBGaWxlLmxpbmVzOwoJCWxldCBjb2RlUmFuZ2VzID0gaGVscEZpbGUuZmVuY2VkQ29kZUJsb2NrTGluZVJhbmdlczsKCQlsZXQgbm9uQ29kZVJhbmdlcyA9IDEudG8obGluZXMuc2l6ZSkuZGlmZmVyZW5jZUFsbChjb2RlUmFuZ2VzKS5kZXJpdmVSYW5nZUxpc3Q7CgkJbGV0IGFsbFJhbmdlcyA9IChjb2RlUmFuZ2VzICsrIG5vbkNvZGVSYW5nZXMpLnNvcnRCeSEgeyA6cCA6cSB8CgkJCXAuc3RhcnQgPCBxLnN0YXJ0CgkJfTsKCQlsZXQgZnJhZ21lbnRzID0gYWxsUmFuZ2VzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWxpbmVzLmF0QWxsKGVhY2gpCgkJfTsKCQlsZXQgcGxhY2UgPSB7IDppdGVtIHwKCQkJbGV0IGhlbHBJdGVtID0gJ2RpdicuY3JlYXRlRWxlbWVudCgKCQkJCSgKCQkJCQljbGFzczogJ2hlbHBWaWV3ZXJJdGVtJwoJCQkJKQoJCQkpOwoJCQloZWxwSXRlbS5hcHBlbmRDaGlsZChpdGVtLm91dGVyRWxlbWVudCk7CgkJCXNlbGYub3V0ZXJFbGVtZW50LmFwcGVuZENoaWxkKGhlbHBJdGVtKQoJCX07CgkJc2VsZi5vdXRlckVsZW1lbnQucmVtb3ZlQWxsQ2hpbGRyZW4hOwoJCWZyYWdtZW50cy5kbyB7IDplYWNoIHwKCQkJZWFjaC5maXJzdC5pc0NvZGVGZW5jZS5pZiB7CgkJCQllYWNoLmFsbEJ1dEZpcnN0QW5kTGFzdC5zcGxpdE9uKFsnJ10pLmRvIHsgOmNvZGVCbG9jayB8CgkJCQkJY29kZUJsb2NrLmZpcnN0LmJlZ2luc1dpdGgoJz4+PiAnKS5pZiB7CgkJCQkJCWNvZGVCbG9jay5wYXJzZURvY3VtZW50YXRpb25UZXN0LmFzU21hbGxQcm9ncmFtKHNlbGYuc21hbGxLYW5zYXMpLnBsYWNlCgkJCQkJfSB7CgkJCQkJCVNtYWxsUHJvZ3JhbShzZWxmLnNtYWxsS2Fuc2FzLCAnJywgY29kZUJsb2NrLnVubGluZXMsICcnKS5wbGFjZQoJCQkJCX0KCQkJCX0KCQkJfSB7CgkJCQlUZXh0RWRpdG9yKHNlbGYuc21hbGxLYW5zYXMsICdIZWxwIEZpbGUgRnJhZ21lbnQnLCAndGV4dC9tYXJrZG93bicsIGVhY2gudW5saW5lcykucGxhY2UKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _helpFile) {
    /* Statements */
    let _lines = _lines_1(_helpFile);
    let _codeRanges = _fencedCodeBlockLineRanges_1(_helpFile);
    let _nonCodeRanges = _deriveRangeList_1(
      _differenceAll_2(_to_2(1n, _size_1(_lines)), _codeRanges),
    );
    let _allRanges = _sortByInPlace_2(
      _plusSignPlusSign_2(_codeRanges, _nonCodeRanges),
      sl.annotateFunction(function (_p, _q) {
        /* Statements */
        return _lessThanSign_2(_start_1(_p), _start_1(_q));
      }, ["p", "q"]),
    );
    let _fragments = _collect_2(
      _allRanges,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atAll_2(_lines, _each);
      }, ["each"]),
    );
    let _place_1 = sl.annotateFunction(function (_item) {
      /* Statements */
      let _helpItem = _createElement_2(
        "div",
        _Record_1([["class", "helpViewerItem"]]),
      );
      _appendChild_2(_helpItem, _outerElement_1(_item));
      return _appendChild_2(_outerElement_1(_self), _helpItem);
    }, ["item"]);
    sl.splArityCheck(_place_1, 1, "Initializer: _place_1");
    _removeAllChildrenInPlace_1(_outerElement_1(_self));
    return _do_2(
      _fragments,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _isCodeFence_1(_first_1(_each)),
          sl.annotateFunction(function () {
            /* Statements */
            return _do_2(
              _splitOn_2(_allButFirstAndLast_1(_each), [""]),
              sl.annotateFunction(function (_codeBlock) {
                /* Statements */
                return _if_3(
                  _beginsWith_2(_first_1(_codeBlock), ">>> "),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _place_1(
                      _asSmallProgram_2(
                        _parseDocumentationTest_1(_codeBlock),
                        _smallKansas_1(_self),
                      ),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _place_1(
                      _SmallProgram_4(
                        _smallKansas_1(_self),
                        "",
                        _unlines_1(_codeBlock),
                        "",
                      ),
                    );
                  }, []),
                );
              }, ["codeBlock"]),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _place_1(
              _TextEditor_4(
                _smallKansas_1(_self),
                "Help File Fragment",
                "text/markdown",
                _unlines_1(_each),
              ),
            );
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "helpFile"]),
], [
  ["title"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0hlbHAgRmlsZSBWaWV3ZXInCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return "Help File Viewer";
  }, ["self"]),
]]);
_declareMethodList_3(["SmallKansas"], "HelpFileViewer", [[
  ["helpFileViewer"],
  ["self", "event"],
  "eyA6c2VsZiA6ZXZlbnQgfAoJCXNlbGYuZnJhbWVTZXQuZGV0ZWN0SWZOb25lIHsgOmVhY2ggfAoJCQllYWNoLnRpdGxlID0gJ0hlbHAgRmlsZSBWaWV3ZXInCgkJfSB7CgkJCWxldCB2aWV3ZXIgPSBuZXdIZWxwRmlsZVZpZXdlcigpLmluaXRpYWxpemUhKHNlbGYpOwoJCQlzZWxmLmFkZEZyYW1lKHZpZXdlciwgZXZlbnQpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _event) {
    /* Statements */
    return _detectIfNone_3(
      _frameSet_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_title_1(_each), "Help File Viewer");
      }, ["each"]),
      sl.annotateFunction(function () {
        /* Statements */
        let _viewer = _initializeInPlace_2(_newHelpFileViewer_0(), _self);
        return _addFrame_3(_self, _viewer, _event);
      }, []),
    );
  }, ["self", "event"]),
], [
  ["helpFor"],
  ["self", "topic", "event"],
  "eyA6c2VsZiA6dG9waWMgOmV2ZW50IHwKCQlzeXN0ZW0ucmVxdWVzdExpYnJhcnlJdGVtKAoJCQknSGVscEluZGV4JwoJCSkudGhlbiB7IDpoZWxwSW5kZXggfAoJCQloZWxwSW5kZXguZmV0Y2hGb3IodG9waWMpLnRoZW4geyA6YVN0cmluZyB8CgkJCQlhU3RyaW5nLmlmTm90TmlsIHsKCQkJCQlsZXQgc3ViamVjdCA9IHNlbGYuaGVscEZpbGVWaWV3ZXIoZXZlbnQpLnN1YmplY3Q7CgkJCQkJbGV0IGhlbHBGaWxlID0gSGVscEZpbGUodG9waWMsIGFTdHJpbmcpOwoJCQkJCXN1YmplY3Quc2hvd0hlbHBGaWxlKGhlbHBGaWxlKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _topic, _event) {
    /* Statements */
    return _then_2(
      _requestLibraryItem_2(_system, "HelpIndex"),
      sl.annotateFunction(function (_helpIndex) {
        /* Statements */
        return _then_2(
          _fetchFor_2(_helpIndex, _topic),
          sl.annotateFunction(function (_aString) {
            /* Statements */
            return _ifNotNil_2(
              _aString,
              sl.annotateFunction(function () {
                /* Statements */
                let _subject = _subject_1(_helpFileViewer_2(_self, _event));
                let _helpFile = _HelpFile_2(_topic, _aString);
                return _showHelpFile_2(_subject, _helpFile);
              }, []),
            );
          }, ["aString"]),
        );
      }, ["helpIndex"]),
    );
  }, ["self", "topic", "event"]),
]]);
