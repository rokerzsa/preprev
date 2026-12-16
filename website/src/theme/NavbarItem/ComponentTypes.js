import React from 'react';
import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import DropdownNavbarItem from '@theme/NavbarItem/DropdownNavbarItem';
import useCourses from '../../useCourses';

function Subjects(props) {
  const courses = useCourses();
  const items = courses.map(({label, to, area}, index) => ({
    label, to, exact: true,
    'data-area': courses[index - 1]?.area !== area ? area : undefined,
  }));
  return <DropdownNavbarItem {...props} items={items} />;
}

export default {...ComponentTypes, 'custom-subjects': Subjects};
