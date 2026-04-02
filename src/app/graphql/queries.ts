import { gql } from 'apollo-angular';

export const GET_COUNTRIES_QUERY = gql`
  query ExampleQuery {
    countries {
      name
      continent {
        name
        code
      }
      phone
      currency
      code
      emoji
    }
  }
`;

export const CONTINENT_OPTIONS_QUERY = gql`
  query Continents {
    continents {
      name
      code
    }
  }
`;
