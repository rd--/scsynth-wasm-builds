_declareType_6("ListChooser", false, "ListChooser", ["@Object"], [
  "listChooserPane",
  "filterText",
  "select",
  "entries",
  "ignoreCase",
], null);
_declareMethodList_3(["ListChooser"], "ListChooser", [[
  ["applyFilter"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGNhc2VSdWxlLzEgPSBzZWxmLmlnbm9yZUNhc2UuaWYgewoJCQl0b0xvd2VyQ2FzZS8xCgkJfSB7CgkJCWlkZW50aXR5LzEKCQl9OwoJCWxldCBmaWx0ZXIvMSA9IHNlbGYuZmlsdGVyVGV4dC5pZk5pbCB7CgkJCXsgOnVudXNlZFN0cmluZyB8CgkJCQl0cnVlCgkJCX0KCQl9IHsKCQkJbGV0IG1hdGNoU3RyaW5nID0gc2VsZi5maWx0ZXJUZXh0LnZhbHVlLmNhc2VSdWxlOwoJCQl7IDphU3RyaW5nIHwKCQkJCWFTdHJpbmcuY2FzZVJ1bGUuaW5jbHVkZXNTdWJzdHJpbmcobWF0Y2hTdHJpbmcpCgkJCX0KCQl9OwoJCXNlbGYuc2VsZWN0LnJlbW92ZUFsbCE7CgkJc2VsZi5zZWxlY3QuYXBwZW5kQ2hpbGRyZW4oc2VsZi5lbnRyaWVzLnNlbGVjdChmaWx0ZXIvMSkuY29sbGVjdCB7IDplYWNoIHwKCQkJVGV4dE9wdGlvbihlYWNoKQoJCX0pOwoJCXNlbGYuc2VsZWN0LmRlc2VsZWN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _caseRule_1 = _if_3(
      _ignoreCase_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _toLowerCase_1;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _identity_1;
      }, []),
    );
    sl.splArityCheck(_caseRule_1, 1, "Initializer: _caseRule_1");
    let _filter_1 = _ifNil_3(
      _filterText_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return sl.annotateFunction(function (_unusedString) {
          /* Statements */
          return true;
        }, ["unusedString"]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _matchString = _caseRule_1(_value_1(_filterText_1(_self)));
        return sl.annotateFunction(function (_aString) {
          /* Statements */
          return _includesSubstring_2(_caseRule_1(_aString), _matchString);
        }, ["aString"]);
      }, []),
    );
    sl.splArityCheck(_filter_1, 1, "Initializer: _filter_1");
    _removeAllInPlace_1(_select_1(_self));
    _appendChildren_2(
      _select_1(_self),
      _collect_2(
        _select_2(_entries_1(_self), _filter_1),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _TextOption_1(_each);
        }, ["each"]),
      ),
    );
    return _deselect_1(_select_1(_self));
  }, ["self"]),
], [
  ["initializeInPlace"],
  ["self", "withFilter", "titleText", "listSize"],
  "eyA6c2VsZiA6d2l0aEZpbHRlciA6dGl0bGVUZXh0IDpsaXN0U2l6ZSB8CgkJc2VsZi5pZ25vcmVDYXNlIDo9IHRydWU7CgkJc2VsZi5saXN0Q2hvb3NlclBhbmUgOj0gJ2RpdicuY3JlYXRlRWxlbWVudCgKCQkJKAoJCQkJY2xhc3M6ICdsaXN0Q2hvb3NlclBhbmUnCgkJCSkKCQkpOwoJCXRpdGxlVGV4dC5pZk5vdE5pbCB7CgkJCWxldCB0aXRsZSA9IFRleHRCdXR0b24oCgkJCQl0aXRsZVRleHQsCgkJCQkoCgkJCQkJY2xhc3M6ICdsaXN0VGl0bGUnCgkJCQkpCgkJCSk7CgkJCXNlbGYubGlzdENob29zZXJQYW5lLmFwcGVuZENoaWxkKHRpdGxlKQoJCX07CgkJd2l0aEZpbHRlci5pZiB7CgkJCXNlbGYuZmlsdGVyVGV4dCA6PSBUZXh0SW5wdXQoCgkJCQknJywKCQkJCSgKCQkJCQljbGFzczogJ2ZpbHRlclRleHQnCgkJCQkpCgkJCSk7CgkJCXNlbGYuZmlsdGVyVGV4dC5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnKSB7IDpldmVudCB8CgkJCQlzZWxmLmFwcGx5RmlsdGVyCgkJCX07CgkJCXNlbGYubGlzdENob29zZXJQYW5lLmFwcGVuZENoaWxkKHNlbGYuZmlsdGVyVGV4dCkKCQl9IHsKCQkJc2VsZi5maWx0ZXJUZXh0IDo9IG5pbAoJCX07CgkJc2VsZi5zZWxlY3QgOj0gJ3NlbGVjdCcuY3JlYXRlRWxlbWVudDsKCQlzZWxmLnNlbGVjdC5zaXplIDo9IGxpc3RTaXplOwoJCXNlbGYubGlzdENob29zZXJQYW5lLmFwcGVuZENoaWxkKHNlbGYuc2VsZWN0KTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _withFilter, _titleText, _listSize) {
    /* Statements */
    _ignoreCaseMutateInPlace_2(_self, true);
    _listChooserPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "listChooserPane"]])),
    );
    _ifNotNil_2(
      _titleText,
      sl.annotateFunction(function () {
        /* Statements */
        let _title = _TextButton_2(
          _titleText,
          _Record_1([["class", "listTitle"]]),
        );
        return _appendChild_2(_listChooserPane_1(_self), _title);
      }, []),
    );
    _if_3(
      _withFilter,
      sl.annotateFunction(function () {
        /* Statements */
        _filterTextMutateInPlace_2(
          _self,
          _TextInput_2("", _Record_1([["class", "filterText"]])),
        );
        _addEventListener_3(
          _filterText_1(_self),
          "change",
          sl.annotateFunction(function (_event) {
            /* Statements */
            return _applyFilter_1(_self);
          }, ["event"]),
        );
        return _appendChild_2(_listChooserPane_1(_self), _filterText_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _filterTextMutateInPlace_2(_self, null);
      }, []),
    );
    _selectMutateInPlace_2(_self, _createElement_1("select"));
    _sizeMutateInPlace_2(_select_1(_self), _listSize);
    _appendChild_2(_listChooserPane_1(_self), _select_1(_self));
    return _self;
  }, ["self", "withFilter", "titleText", "listSize"]),
], [
  ["setEntries"],
  ["self", "entries"],
  "eyA6c2VsZiA6ZW50cmllcyB8CgkJc2VsZi5lbnRyaWVzIDo9IGVudHJpZXM7CgkJc2VsZi5hcHBseUZpbHRlcgoJfQ==",
  sl.annotateFunction(function (_self, _entries) {
    /* Statements */
    _entriesMutateInPlace_2(_self, _entries);
    return _applyFilter_1(_self);
  }, ["self", "entries"]),
]]);
_declareMethodList_3(["Boolean"], "ListChooser", [[
  ["ListChooser"],
  ["self", "title", "listSize"],
  "eyA6c2VsZiA6dGl0bGUgOmxpc3RTaXplIHwKCQluZXdMaXN0Q2hvb3NlcigpLmluaXRpYWxpemUhKHNlbGYsIHRpdGxlLCBsaXN0U2l6ZSkKCX0=",
  sl.annotateFunction(function (_self, _title, _listSize) {
    /* Statements */
    return _initializeInPlace_4(_newListChooser_0(), _self, _title, _listSize);
  }, ["self", "title", "listSize"]),
]]);
